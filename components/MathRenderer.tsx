import { BlockMath, InlineMath } from "react-katex";

const tokenPattern = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+\*\*)/g;

export function MathRenderer({ text }: { text: string }) {
  return (
    <>
      {text.split(tokenPattern).map((token, index) => {
        if (token.startsWith("$$") && token.endsWith("$$")) {
          return (
            <div className="math-block" key={index}>
              <BlockMath math={token.slice(2, -2).trim()} />
            </div>
          );
        }

        if (token.startsWith("$") && token.endsWith("$")) {
          return <InlineMath key={index} math={token.slice(1, -1)} />;
        }

        if (token.startsWith("**") && token.endsWith("**")) {
          return <strong key={index}>{token.slice(2, -2)}</strong>;
        }

        return <span key={index}>{token}</span>;
      })}
    </>
  );
}
