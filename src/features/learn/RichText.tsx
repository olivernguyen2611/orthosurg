// Hiển thị văn bản thuần của nội dung: đoạn cách nhau bằng dòng trống; dòng "- " là gạch đầu dòng.
export function RichText({ text }: { text: string }) {
  const blocks = text.trim().split(/\n\s*\n/)
  return (
    <>
      {blocks.map((block, i) => {
        const lines = block.split('\n')
        if (lines.every((l) => l.startsWith('- '))) {
          return (
            <ul key={i} className="my-3 list-disc space-y-1.5 pl-5">
              {lines.map((l, j) => (
                <li key={j}>{l.slice(2)}</li>
              ))}
            </ul>
          )
        }
        return (
          <p key={i} className="my-3">
            {block}
          </p>
        )
      })}
    </>
  )
}
