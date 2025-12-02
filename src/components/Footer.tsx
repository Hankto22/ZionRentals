export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-900 bg-bg py-5 text-[11px] text-slate-500">
      <div className="container flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p>© {year} ZionRental. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-300">
            Terms
          </a>
          <a href="#" className="hover:text-slate-300">
            Privacy
          </a>
          <a href="#" className="hover:text-slate-300">
            Support
          </a>
        </div>
      </div>
    </footer>
  );
}