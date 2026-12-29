import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function AIGuide({ content }) {
  if (!content) return null;

  return (
    <div className="ai-guide">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  );
}