export default function WorkText({ text, genre, language }) {
  const paragraphClass = genre === 'prose' ? 'poem-detail__paragraph' : 'poem-detail__stanza';
  return text.split(/\n{2,}/).map((block, index) => (
    <p key={index} lang={language} className={paragraphClass}>
      {block}
    </p>
  ));
}
