export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-gray-500 sm:flex-row">
        <span>&copy; {new Date().getFullYear()} PolyShop</span>
        <span>A Fastify microservices demo.</span>
      </div>
    </footer>
  );
}

export default Footer;
