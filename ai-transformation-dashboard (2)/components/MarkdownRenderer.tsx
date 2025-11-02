import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
    const renderWithSimpleMarkdown = (text: string) => {
        // Bold: **text** -> <strong>text</strong>
        const bolded = text.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-text-primary">$1</strong>');
        return <span dangerouslySetInnerHTML={{ __html: bolded }} />;
    };

    const lines = content.split('\n').filter(line => line.trim() !== '');
    const renderedElements: React.ReactNode[] = [];
    let currentList: React.ReactNode[] = [];

    const flushList = () => {
        if (currentList.length > 0) {
            renderedElements.push(<ul key={`ul-${renderedElements.length}`} className="space-y-2 list-none pl-2">{currentList}</ul>);
            currentList = [];
        }
    };

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        // Match Headings: **Title:** or **Title**
        if (line.startsWith('**') && (line.endsWith('**') || line.endsWith('**:'))) {
            flushList();
            const title = line.replace(/\*|:/g, '');
            renderedElements.push(<h4 key={`h-${i}`} className="text-lg font-semibold text-brand-purple mt-4 mb-2">{title}</h4>);
            continue;
        }

        // Match list items: * item
        if (line.trim().startsWith('* ')) {
            const itemContent = line.trim().substring(2);
            currentList.push(
                <li key={`li-${i}`} className="flex items-start text-text-secondary">
                    <span className="text-brand-blue mr-3 mt-1">&#8226;</span>
                    <span>{renderWithSimpleMarkdown(itemContent)}</span>
                </li>
            );
            continue;
        }

        // Paragraph
        flushList();
        renderedElements.push(<p key={`p-${i}`} className="text-text-secondary">{renderWithSimpleMarkdown(line)}</p>);
    }

    flushList(); // Flush any remaining list items at the end

    return <div className="prose prose-sm max-w-none">{renderedElements}</div>;
};

export default MarkdownRenderer;
