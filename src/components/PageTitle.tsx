/** Sizes a title so its longest word fills most of the screen, up to the site's display size. */
const fitTitle = (title: string): string => {
  const longestWord = Math.max(6, ...title.split(' ').map(word => word.length));
  return `min(15rem, ${(140 / longestWord).toFixed(2)}vw)`;
};

interface PageTitleProps {
  title: string;
  /** Short facts beside the title, such as a count or a year. */
  aside?: React.ReactNode;
}

/** The large title that opens the 404 page. */
export const PageTitle = ({ title, aside }: PageTitleProps) => (
  <div className="flex min-h-[70svh] w-[91%] mx-auto flex-wrap content-end items-end justify-between gap-x-[4rem] gap-y-[2rem] pt-[12rem] pb-[5rem]">
    <div className="overflow-hidden">
      <h1 className="title-rise leading-[0.95] tracking-[-0.02em]" style={{ fontSize: fitTitle(title) }}>
        {title}
      </h1>
    </div>
    {aside ? <div className="text-md pb-[1rem]">{aside}</div> : null}
  </div>
);
