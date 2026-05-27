type FontCardProps = {
    heading: string;
    body: string;
    category: string;
    preview: string;
  };
  
  export default function FontCard({
    heading,
    body,
    category,
    preview,
  }: FontCardProps) {
    return (
      <div className="border rounded-xl p-6">
        <p className="text-sm mb-4">{category}</p>
  
        <h2 className="text-3xl font-bold mb-2">
          {heading}
        </h2>
  
        <p className="text-lg mb-6">
          {preview}
        </p>
  
        <p className="text-sm">
          Body Font: {body}
        </p>
      </div>
    );
  }