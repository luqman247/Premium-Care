import { PRIVACY_NOTICES } from "@/lib/privacy-notices";

/** Full privacy notices, shown on /privatliv */
export function PrivacyNotices() {
  return (
    <>
      <nav className="pt-24" aria-label="Privatlivspolitikker">
        <h2 className="text-[30px] leading-normal text-midnight">
          Vælg det, der gælder dig
        </h2>
        <ul className="mt-8 space-y-3 list-none">
          {PRIVACY_NOTICES.map((notice) => (
            <li key={notice.id}>
              <a
                href={`#${notice.id}`}
                className="text-[17px] leading-body text-midnight underline underline-offset-4 focus-ring"
              >
                {notice.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {PRIVACY_NOTICES.map((notice) => (
        <section
          key={notice.id}
          id={notice.id}
          className="pt-24 scroll-mt-24"
          aria-labelledby={`${notice.id}-heading`}
        >
          <h2
            id={`${notice.id}-heading`}
            className="text-[30px] leading-normal text-midnight"
          >
            {notice.title}
          </h2>
          <p className="text-[19px] leading-body text-midnight/90 mt-8">
            {notice.intro}
          </p>

          {notice.blocks.map((block) => (
            <div key={block.heading} className="mt-12">
              <h3 className="text-[22px] leading-normal text-midnight">
                {block.heading}
              </h3>
              {block.items ? (
                <ul className="mt-5 space-y-3 list-disc pl-5">
                  {block.items.map((item) => (
                    <li key={item} className="text-[17px] leading-body text-midnight/80">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
              {block.purposes ? (
                <dl className="mt-5 space-y-5">
                  {block.purposes.map((row) => (
                    <div key={row.purpose}>
                      <dt className="text-[17px] leading-body text-midnight">
                        {row.purpose}
                      </dt>
                      <dd className="text-[15px] leading-body text-midnight/70 mt-1">
                        {row.basis}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {block.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[17px] leading-body text-midnight/80 mt-5"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
