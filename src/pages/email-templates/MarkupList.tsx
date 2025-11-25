import React, { useState } from 'react';
import { Input, Space, Spin, Empty } from 'antd';
import { SearchOutlined, FileTextOutlined } from '@ant-design/icons';
import { useNotification } from '@/contexts';
import { getMarkupsByProjectId } from '@/services/EmailMarkupService';

interface MarkupListProps {
  projectId?: number;
}

const MarkupList: React.FC<MarkupListProps> = ({ projectId }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [markups, setMarkups] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const notification = useNotification();

  React.useEffect(() => {
    const fetchMarkups = async () => {
      if (!projectId) {
        setMarkups([]);
        return;
      }

      setLoading(true);
      try {
        const response = await getMarkupsByProjectId(projectId);
        if (response.isSuccess) {
          // Ensure value is an array before setting state
          setMarkups(Array.isArray(response.value) ? response.value : []);
        } else {
          notification.error(response.errorMessageKey || 'Failed to fetch markups');
        }
      } catch (error) {
        console.error('Failed to fetch markups', error);
        notification.error('An error occurred while fetching markups');
      } finally {
        setLoading(false);
      }
    };

    fetchMarkups();
  }, [projectId, notification]);

  const filteredMarkups = (Array.isArray(markups) ? markups : []).filter((markup) =>
    (markup?.markupKey || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (markup?.markupValue || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDragStart = (e: React.DragEvent, markup: string) => {
    e.dataTransfer.setData('text/plain', markup);
    e.dataTransfer.effectAllowed = 'copy';

    // Create an invisible drag image to hide the ghost effect
    const img = new Image();
    img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    e.dataTransfer.setDragImage(img, 0, 0);
  };

  const handleMarkupClick = (markup: string) => {
    navigator.clipboard
      .writeText(markup)
      .then(() => {
        notification.success('Markup copied to clipboard');
      })
      .catch(() => {
        notification.error('Failed to copy markup');
      });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 bg-card-background border-b border-border">
        <Input placeholder="Search markups..." prefix={<SearchOutlined />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} allowClear />
      </div>

      <div className="flex-1 overflow-auto p-2 bg-background">
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <Spin />
          </div>
        ) : filteredMarkups.length === 0 ? (
          <Empty description={projectId ? "No markups found" : "Select a project"} image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          <Space direction="vertical" className="w-full" size="small">
            {filteredMarkups.map((markup) => (
              <div
                key={markup.id}
                draggable
                onDragStart={(e) => handleDragStart(e, markup.markupValue)}
                onClick={() => handleMarkupClick(markup.markupValue)}
                className="group px-3 py-2 bg-card-background border border-stroke rounded cursor-pointer transition-all duration-200 hover:border-primary hover:bg-[#e6f7ff] relative"
              >
                <div className="flex items-center gap-2">
                  <FileTextOutlined className="text-primary text-sm" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-primary-font">{markup.markupKey}</div>
                    <div className="text-xs text-secondary-font font-mono">{markup.markupValue}</div>
                  </div>
                </div>
                <div className="absolute top-1 right-2 text-[10px] text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white px-1.5 py-0.5 rounded shadow-sm border border-primary/20">
                  Click to copy • Drag to insert
                </div>
              </div>
            ))}
          </Space>
        )}
      </div>
    </div>
  );
};

export default MarkupList;
