import React from 'react';
import { Card, Row, Col } from 'antd';
import './Skeleton.css';

interface SkeletonProps {
  rows?: number;
  avatar?: boolean;
  title?: boolean;
  active?: boolean;
  className?: string;
}

export const SkeletonLine: React.FC<{ width?: string; height?: string; className?: string }> = ({ 
  width = '100%', 
  height = '16px',
  className = '' 
}) => (
  <div 
    className={`skeleton-line ${className}`} 
    style={{ width, height }}
  />
);

export const SkeletonCircle: React.FC<{ size?: number; className?: string }> = ({ 
  size = 40,
  className = '' 
}) => (
  <div 
    className={`skeleton-circle ${className}`} 
    style={{ width: size, height: size }}
  />
);

export const SkeletonText: React.FC<SkeletonProps> = ({ 
  rows = 3,
  className = '' 
}) => (
  <div className={`skeleton-text ${className}`}>
    {Array.from({ length: rows }).map((_, index) => (
      <SkeletonLine 
        key={index} 
        width={index === rows - 1 ? '60%' : '100%'} 
      />
    ))}
  </div>
);

export const SkeletonAvatar: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <SkeletonCircle size={size} />
);

export const SkeletonCard: React.FC<{ avatar?: boolean; rows?: number }> = ({ 
  avatar = false, 
  rows = 3 
}) => (
  <Card className="skeleton-card">
    <div style={{ display: 'flex', gap: '16px' }}>
      {avatar && <SkeletonAvatar size={48} />}
      <div style={{ flex: 1 }}>
        <SkeletonLine height="20px" width="40%" className="mb-3" />
        <SkeletonText rows={rows} />
      </div>
    </div>
  </Card>
);

export const SkeletonTable: React.FC<{ rows?: number; columns?: number }> = ({ 
  rows = 5, 
  columns = 4 
}) => (
  <div className="skeleton-table">
    {/* Table Header */}
    <div className="skeleton-table-header">
      <Row gutter={16}>
        {Array.from({ length: columns }).map((_, index) => (
          <Col key={`header-${index}`} span={24 / columns}>
            <SkeletonLine height="20px" width="80%" />
          </Col>
        ))}
      </Row>
    </div>
    
    {/* Table Rows */}
    {Array.from({ length: rows }).map((_, rowIndex) => (
      <div key={`row-${rowIndex}`} className="skeleton-table-row">
        <Row gutter={16}>
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Col key={`cell-${rowIndex}-${colIndex}`} span={24 / columns}>
              <SkeletonLine height="16px" width="90%" />
            </Col>
          ))}
        </Row>
      </div>
    ))}
  </div>
);

export const SkeletonStatCard: React.FC = () => (
  <Card className="skeleton-stat-card">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ flex: 1 }}>
        <SkeletonLine height="16px" width="60%" className="mb-2" />
        <SkeletonLine height="28px" width="40%" />
      </div>
      <SkeletonCircle size={48} />
    </div>
  </Card>
);

export const SkeletonForm: React.FC<{ fields?: number }> = ({ fields = 4 }) => (
  <div className="skeleton-form">
    {Array.from({ length: fields }).map((_, index) => (
      <div key={`field-${index}`} className="skeleton-form-field">
        <SkeletonLine height="14px" width="30%" className="mb-2" />
        <SkeletonLine height="40px" width="100%" />
      </div>
    ))}
  </div>
);

export const SkeletonDashboard: React.FC = () => (
  <div className="skeleton-dashboard">
    {/* Stats Row */}
    <Row gutter={[24, 24]} className="mb-6">
      {Array.from({ length: 4 }).map((_, index) => (
        <Col xs={24} sm={12} lg={6} key={`stat-${index}`}>
          <SkeletonStatCard />
        </Col>
      ))}
    </Row>
    
    {/* Content Grid */}
    <Row gutter={[24, 24]} className="mb-6">
      <Col xs={24} lg={12}>
        <Card className="h-full">
          <SkeletonLine height="24px" width="40%" className="mb-4" />
          <div className="space-y-4">
             <SkeletonLine height="20px" width="100%" />
             <SkeletonLine height="20px" width="100%" />
             <SkeletonLine height="20px" width="100%" />
          </div>
        </Card>
      </Col>
      <Col xs={24} lg={12}>
        <Card className="h-full">
          <SkeletonLine height="24px" width="40%" className="mb-4" />
          <Row gutter={[16, 16]}>
             {Array.from({ length: 4 }).map((_, i) => (
               <Col span={12} key={i}>
                 <SkeletonLine height="80px" width="100%" />
               </Col>
             ))}
          </Row>
        </Card>
      </Col>
    </Row>

    {/* Recent Activity */}
    <Card>
       <SkeletonLine height="24px" width="30%" className="mb-4" />
       <SkeletonTable rows={5} columns={4} />
    </Card>
  </div>
);

export const SkeletonProfile: React.FC = () => (
  <Card className="skeleton-profile">
    <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
      <SkeletonCircle size={100} />
      <div style={{ flex: 1 }}>
        <SkeletonLine height="28px" width="40%" className="mb-2" />
        <SkeletonLine height="16px" width="60%" className="mb-2" />
        <SkeletonLine height="16px" width="50%" />
      </div>
    </div>
    <div className="skeleton-profile-details">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={`detail-${index}`} style={{ marginBottom: '16px' }}>
          <SkeletonLine height="14px" width="30%" className="mb-2" />
          <SkeletonLine height="20px" width="70%" />
        </div>
      ))}
    </div>
  </Card>
);

export const SkeletonList: React.FC<{ items?: number; avatar?: boolean }> = ({ 
  items = 5,
  avatar = true 
}) => (
  <div className="skeleton-list">
    {Array.from({ length: items }).map((_, index) => (
      <div key={`list-item-${index}`} className="skeleton-list-item">
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          {avatar && <SkeletonCircle size={40} />}
          <div style={{ flex: 1 }}>
            <SkeletonLine height="18px" width="60%" className="mb-2" />
            <SkeletonLine height="14px" width="80%" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

// Export a default skeleton component for general use
const Skeleton: React.FC<SkeletonProps> = ({ 
  rows = 3, 
  avatar = false, 
  title = false,
  active = true,
  className = '' 
}) => (
  <div className={`skeleton-wrapper ${active ? 'skeleton-active' : ''} ${className}`}>
    <div style={{ display: 'flex', gap: '16px' }}>
      {avatar && <SkeletonAvatar />}
      <div style={{ flex: 1 }}>
        {title && <SkeletonLine height="20px" width="40%" className="mb-3" />}
        <SkeletonText rows={rows} />
      </div>
    </div>
  </div>
);

export default Skeleton;
