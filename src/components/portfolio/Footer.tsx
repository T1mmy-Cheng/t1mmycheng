import { githubProfile } from "@/data/projects";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-medium text-fg">Tim Yau Cheng</p>
          <p className="mt-1 text-sm text-muted">
            Electrical Engineering · City University of Hong Kong
          </p>
          <p className="mt-1 text-sm text-muted">Junior member, CityU UR</p>
        </div>
        <div className="flex flex-col gap-3 text-sm md:items-end">
          <a
            href={githubProfile}
            target="_blank"
            rel="noreferrer noopener"
            className="text-muted transition-colors duration-150 hover:text-fg"
          >
            github.com/T1mmy-Cheng
          </a>
          <p className="font-mono text-xs text-subtle">© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
