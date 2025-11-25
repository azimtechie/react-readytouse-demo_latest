import {useState} from 'react';
import {Typography, Button, Checkbox, Form, Card} from 'antd';
import {EyeInvisibleOutlined, EyeTwoTone} from '@ant-design/icons';
import {useAuth, type LoginCredentials} from '@/contexts/auth';
import {useNotification} from '@/contexts/notification';
import {useNavigate, useLocation} from 'react-router';
import {FormInput} from '@/components/common';
import {MdMailOutline} from 'react-icons/md';

const {Title, Text} = Typography;

interface LoginFormData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

const LoginPage = () => {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const {login} = useAuth();
  const notification = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  // Get the intended destination or default to dashboard
  const from = (location.state as {from?: {pathname: string}})?.from?.pathname || '/dashboard';

  const handleSubmit = async (values: LoginFormData) => {
    setIsLoading(true);
    try {
      const credentials: LoginCredentials = {
        email: values.email,
        password: values.password,
        rememberMe: values.rememberMe,
      };

      await login(credentials);
      navigate(from, {replace: true});
    } catch (error) {
      notification.error({
        message: 'Login Failed',
        description: error instanceof Error ? error.message : 'Please check your credentials and try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-background overflow-y-auto">
      {/* Blue Background Section - Top 50% */}
      <div
        className="w-full relative flex flex-col items-center justify-start pt-4 2xl:pt-16"
        style={{
          height: '40vh',
          background: 'linear-gradient(135deg, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 80%, black) 50%, color-mix(in srgb, var(--color-primary) 60%, black) 100%)',
        }}
      >
        {/* Left Pattern */}
        <div
          className="absolute left-0 top-0 h-full w-80"
          style={{
            backgroundImage: `url('/imgs/LoginPatters.png')`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'left center',
            backgroundSize: '320px auto',
          }}
        />

        {/* Right Pattern */}
        <div
          className="absolute right-0 top-0 h-full w-80"
          style={{
            backgroundImage: `url('/imgs/LoginPatters.png')`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right center',
            backgroundSize: '320px auto',
          }}
        />
        <div className="relative z-10 text-center">
          <img className="mx-auto 2xl:mb-4 mb-2" src="./imgs/LoginCorner.svg" alt="" />
          <Title level={2} className="mb-1 2xl:mb-2 text-white font-bold">
            Sign in to your Account
          </Title>
          <Text className="text-white/90">Enter your email and password to log in</Text>
        </div>
      </div>

      <div className="w-full bg-background relative">
        {/* Login Card - Positioned to overlap both backgrounds */}
        <div className="flex justify-center absolute inset-x-0 z-20" style={{top: '-15vh'}}>
          <Card variant="borderless">
            <Form form={form} name="login" onFinish={handleSubmit} layout="vertical" size="large" requiredMark={false}>
              <FormInput
                name="email"
                label="Email"
                rules={[
                  {required: true, message: 'Please enter your email'},
                  {type: 'email', message: 'Please enter a valid email'},
                ]}
                suffix={<MdMailOutline className="text-icon-secondary-font" />}
                size="large"
              />

              {/* Password Input */}
              <FormInput
                name="password"
                label="Password"
                rules={[
                  {required: true, message: 'Please enter your password'},
                  {min: 6, message: 'Password must be at least 6 characters'},
                ]}
                size="large"
                isPassword
                iconRender={(visible: boolean) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
              />

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between mb-4">
                <Form.Item name="rememberMe" valuePropName="checked" className="mb-0">
                  <Checkbox className="text-secondary-font">Remember me</Checkbox>
                </Form.Item>
                <a>Forgot Password ?</a>
              </div>

              {/* Login Button */}
              <Form.Item className="mb-6">
                <Button type="primary" htmlType="submit" loading={isLoading} size="large" className="w-full">
                  {isLoading ? 'Signing in...' : 'Log In'}
                </Button>
              </Form.Item>

              {/* Divider */}
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-stroke"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="px-4 bg-base-white text-secondary-font">Or login with</span>
                </div>
              </div>

              {/* Social Login Buttons */}
              <div className="space-y-3 mb-6">
                <Button className="w-full " icon={<img src="/imgs/icons/google.svg" alt="Google" className="w-6 h-6" />}>
                  <span className="text-secondary-font font-medium">Continue with Google</span>
                </Button>

                <Button className="w-full " icon={<img src="/imgs/icons/Microsoft.svg" alt="Microsoft" className="w-5 h-5" />}>
                  <span className="text-secondary-font font-medium">Continue with Microsoft</span>
                </Button>
              </div>

              {/* Sign Up Link */}
              <div className="text-center">
                <Text className="text-secondary-font">
                  Don't have an account? <a>Sign Up</a>
                </Text>
              </div>
            </Form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
