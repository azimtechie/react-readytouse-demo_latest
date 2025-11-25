import React, { useState, useEffect } from 'react';
import ProfileForm from './ProfileForm';
import type { UpdateProfileRequest } from '@/types';
import { useNotification, useAuth } from '@/contexts';
import { getUserById, updateProfile } from '@/services/AuthService';
import { SkeletonForm } from '@/components/common';

const ProfilePage: React.FC = () => {
    const { user, updateUser } = useAuth();
    const notification = useNotification();
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const [initialValues, setInitialValues] = useState<Partial<UpdateProfileRequest> | undefined>();

    useEffect(() => {
        const fetchUserData = async () => {
            if (!user?.id) {
                setInitialLoading(false);
                return;
            }

            try {
                const response = await getUserById(Number(user.id));

                if (response.isSuccess && response.value) {
                    setInitialValues({
                        firstName: response.value.firstName,
                        lastName: response.value.lastName,
                        email: response.value.email,
                        username: response.value.username,
                    });
                } else {
                    notification.error(response.errorMessageKey || 'Failed to load user data');
                    // Fallback to context data
                    setInitialValues({
                        firstName: user.firstName,
                        lastName: user.lastName,
                        email: user.email,
                        username: user.userName,
                    });
                }
            } catch {
                notification.error('An error occurred while loading user data');
                // Fallback to context data
                setInitialValues({
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    username: user.userName,
                });
            } finally {
                setInitialLoading(false);
            }
        };

        fetchUserData();
    }, [user, notification]);

    const handleSubmit = async (values: UpdateProfileRequest) => {
        if (!user) return;

        setLoading(true);
        try {
            const payload: UpdateProfileRequest = {
                id: Number(user.id),
                firstName: values.firstName,
                lastName: values.lastName,
                email: values.email,
                username: values.username,
                password: values.password || '',
                userTypeId: user.userTypeId,
                createdBy: 0,
                updatedBy: Number(user.id),
            };

            const response = await updateProfile(payload);

            if (response.isSuccess) {
                notification.success('Profile updated successfully');
                // Update local user context
                updateUser({
                    firstName: values.firstName,
                    lastName: values.lastName,
                    email: values.email,
                    userName: values.username,
                });
            } else {
                notification.error(response.errorMessageKey || 'Failed to update profile');
            }
        } catch {
            notification.error('An error occurred while updating profile');
        } finally {
            setLoading(false);
        }
    };

    if (initialLoading) {
        return (
            <div className="p-6">
                <SkeletonForm fields={4} />
            </div>
        );
    }

    return <ProfileForm initialValues={initialValues} onSubmit={handleSubmit} loading={loading} />;
};

export default ProfilePage;
