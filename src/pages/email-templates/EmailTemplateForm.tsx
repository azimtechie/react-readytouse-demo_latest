import React, {useMemo, useRef, useState} from 'react';
import {Form, Tabs, Row, Col, Select} from 'antd';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import {FormInput, FormWrapper} from '@/components/common';
import {validationRules, useFormNavigationBlocker} from '@/utils';
import type {EmailTemplateFormData} from '@/types';
import MarkupList from './MarkupList';
import {getProjects, getProjectCustomers} from '@/services';
import type {Project} from '@/types/project';
import type {Customer} from '@/types/customer';

interface EmailTemplateFormProps {
  onSubmit: (values: EmailTemplateFormData) => void;
  initialValues?: Partial<EmailTemplateFormData>;
  isLoading?: boolean;
  isEditMode?: boolean;
}

const EmailTemplateForm: React.FC<EmailTemplateFormProps> = ({onSubmit, initialValues, isLoading = false, isEditMode = false}) => {
  const [form] = Form.useForm();
  const quillRef = useRef<ReactQuill>(null);
  const [templateBody, setTemplateBody] = useState<string>(initialValues?.templateBody || '');
  const {setHasUnsavedChanges, markAsSubmitting, markSubmissionComplete, BlockerModal} = useFormNavigationBlocker();

  const [projects, setProjects] = useState<Project[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [customersLoading, setCustomersLoading] = useState(false);

  React.useEffect(() => {
    const fetchProjects = async () => {
      setProjectsLoading(true);
      try {
        const response = await getProjects();
        if (response.isSuccess) {
          setProjects(response.value);
        }
      } catch (error) {
        console.error('Failed to fetch projects', error);
      } finally {
        setProjectsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleProjectChange = async (projectId: number) => {
    setCustomersLoading(true);
    form.setFieldsValue({customerId: undefined}); // Reset customer when project changes
    try {
      const response = await getProjectCustomers(projectId);
      if (response.isSuccess) {
        setCustomers(response.value);
      }
    } catch (error) {
      console.error('Failed to fetch customers', error);
    } finally {
      setCustomersLoading(false);
    }
  };

  const handleFormChange = () => {
    setHasUnsavedChanges(true);
  };

  const handleSubmit = () => {
    markAsSubmitting();
    form
      .validateFields()
      .then((values) => {
        // Get HTML content directly from Quill editor
        const editor = quillRef.current?.getEditor();
        const currentTemplateBody = editor?.root.innerHTML || '';

        onSubmit({
          ...(values as EmailTemplateFormData),
          templateBody: currentTemplateBody,
        });
      })
      .catch(() => {
        markSubmissionComplete();
      });
  };

  const handleEditorChange = (content: string) => {
    setTemplateBody(content);
    setHasUnsavedChanges(true);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const markup = e.dataTransfer.getData('text/plain');
    if (markup && quillRef.current) {
      const editor = quillRef.current.getEditor();
      if (editor) {
        // Get position from the current selection (set during dragover)
        const range = editor.getSelection(true);
        const position = range ? range.index : editor.getLength();

        // Insert the markup at the position
        editor.insertText(position, markup);
        editor.setSelection(position + markup.length, 0);
        editor.focus();
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'copy';

    // Update cursor position as user drags over the editor
    if (quillRef.current) {
      const editor = quillRef.current.getEditor();
      if (editor) {
        // Get position from mouse coordinates
        let position = 0;

        if (document.caretPositionFromPoint) {
          const caretPos = document.caretPositionFromPoint(e.clientX, e.clientY);
          if (caretPos && caretPos.offsetNode) {
            const range = document.createRange();
            range.setStart(caretPos.offsetNode, caretPos.offset);
            const sel = window.getSelection();
            if (sel) {
              sel.removeAllRanges();
              sel.addRange(range);
              const quillRange = editor.getSelection();
              if (quillRange) {
                position = quillRange.index;
                editor.setSelection(position, 0); // Set cursor at drop position
              }
            }
          }
        } else if (document.caretRangeFromPoint) {
          const caretRange = document.caretRangeFromPoint(e.clientX, e.clientY);
          if (caretRange) {
            const sel = window.getSelection();
            if (sel) {
              sel.removeAllRanges();
              sel.addRange(caretRange);
              const quillRange = editor.getSelection();
              if (quillRange) {
                position = quillRange.index;
                editor.setSelection(position, 0); // Set cursor at drop position
              }
            }
          }
        }
      }
    }
  };

  // Quill editor modules configuration
  const modules = useMemo(
    () => ({
      toolbar: [
        [{header: [1, 2, 3, 4, 5, 6, false]}],
        [{font: []}],
        [{size: ['small', false, 'large', 'huge']}],
        ['bold', 'italic', 'underline', 'strike'],
        [{color: []}, {background: []}],
        [{script: 'sub'}, {script: 'super'}],
        [{list: 'ordered'}, {list: 'bullet'}],
        [{indent: '-1'}, {indent: '+1'}],
        [{align: []}],
        ['blockquote', 'code-block'],
        ['link', 'image', 'video'],
        ['clean'],
      ],
    }),
    []
  );

  const formats = ['header', 'font', 'size', 'bold', 'italic', 'underline', 'strike', 'color', 'background', 'script', 'list', 'bullet', 'indent', 'align', 'blockquote', 'code-block', 'link', 'image', 'video'];

  const projectId = Form.useWatch('projectId', form);

  return (
    <FormWrapper title="Email Template" onSubmit={handleSubmit} isEditMode={isEditMode} loading={isLoading}>
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          priority: 2,
          ...initialValues,
        }}
        onValuesChange={handleFormChange}
      >
        <Row gutter={16}>
          <Col span={6}>
            <FormInput label="Template Name" name="templateName" rules={[validationRules.required('Template name is required')]} placeholder="Enter template name" />
          </Col>
          <Col span={6}>
            <FormInput label="Email Subject" name="templateSubject" rules={[validationRules.required('Email subject is required')]} placeholder="Enter email subject" />
          </Col>
          <Col span={4}>
            <Form.Item label="Priority" name="priority" rules={[validationRules.required('Priority is required')]}>
              <Select
                placeholder="Select Priority"
                options={[
                  {label: 'Low', value: 1},
                  {label: 'Medium', value: 2},
                  {label: 'High', value: 3},
                ]}
              />
            </Form.Item>
          </Col>
          <Col span={4}>
            <Form.Item label="Project" name="projectId" rules={[validationRules.required('Project is required')]}>
              <Select placeholder="Select Project" loading={projectsLoading} onChange={handleProjectChange} options={projects.map((p) => ({label: p.projectName, value: p.id}))} showSearch filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())} />
            </Form.Item>
          </Col>
          <Col span={4}>
            <Form.Item label="Customer" name="customerId" rules={[validationRules.required('Customer is required')]} tooltip={!projectId ? 'Please select a project to load customers' : undefined}>
              <Select placeholder="Select Customer" loading={customersLoading} options={customers.map((c) => ({label: c.customerName, value: c.id}))} disabled={!customers.length} showSearch filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item label="Markups" className="mb-0">
              <div
                style={{
                  border: '1px solid var(--color-border)',
                  borderRadius: '6px',
                  height: '500px',
                  overflow: 'hidden',
                  background: 'var(--color-card-background)',
                }}
              >
                <MarkupList projectId={projectId} />
              </div>
            </Form.Item>
          </Col>
          <Col span={16}>
            <Form.Item label="HTML Body" required className="mb-0">
              <Tabs
                defaultActiveKey="editor"
                items={[
                  {
                    key: 'editor',
                    label: 'Visual Editor',
                    children: (
                      <div
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        className="quill-wrapper"
                        style={{
                          border: '1px solid var(--color-border)',
                          borderRadius: '6px',
                          overflow: 'hidden',
                        }}
                      >
                        <ReactQuill ref={quillRef} theme="snow" defaultValue={initialValues?.templateBody || ''} onChange={handleEditorChange} modules={modules} formats={formats} style={{height: '400px', marginBottom: '33px'}} placeholder="Start designing your email body here..." />
                        <style>{`
                          .quill-wrapper .ql-toolbar {
                            border: none !important;
                            border-bottom: 1px solid var(--color-border) !important;
                            border-radius: 8px 8px 0 0 !important;
                            background: var(--color-table-background);
                          }
                          .quill-wrapper .ql-container {
                            border: none !important;
                            border-radius: 0 0 8px 8px !important;
                            font-size: 14px;
                            background: var(--color-card-background);
                            color: var(--color-primary-font);
                          }
                          .quill-wrapper .ql-editor.ql-blank::before {
                            color: var(--color-placeholder-font);
                            font-style: normal;
                          }
                          /* Dark mode overrides for Quill toolbar icons */
                          .quill-wrapper .ql-snow .ql-stroke {
                            stroke: var(--color-primary-font);
                          }
                          .quill-wrapper .ql-snow .ql-fill {
                            fill: var(--color-primary-font);
                          }
                          .quill-wrapper .ql-snow .ql-picker {
                            color: var(--color-primary-font);
                          }
                          .quill-wrapper .ql-snow .ql-picker-options {
                            background-color: var(--color-card-background);
                            border-color: var(--color-border);
                          }
                        `}</style>
                      </div>
                    ),
                  },
                  {
                    key: 'code',
                    label: 'HTML Code',
                    children: (
                      <pre
                        style={{
                          border: '1px solid var(--color-border)',
                          borderRadius: '6px',
                          padding: '16px',
                          minHeight: '435px',
                          maxHeight: '500px',
                          overflow: 'auto',
                          background: 'var(--color-table-background)',
                          color: 'var(--color-primary-font)',
                          fontSize: '13px',
                          lineHeight: '1.6',
                        }}
                      >
                        {templateBody}
                      </pre>
                    ),
                  },
                ]}
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
      {BlockerModal}
    </FormWrapper>
  );
};
export default EmailTemplateForm;
