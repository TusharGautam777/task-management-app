export default function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-100 py-6 text-center text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500">
      <p>TaskFlow — crafted for focused work. © {new Date().getFullYear()}</p>
    </footer>
  );
}
