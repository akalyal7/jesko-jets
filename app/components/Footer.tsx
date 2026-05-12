export default function Footer() {
  return (
    <footer className="relative bg-[#050505] pt-40 pb-20 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div>
          <h2 className="text-4xl md:text-6xl font-black tracking-widest mb-12">JESKO JETS</h2>
          <div className="flex flex-col gap-4 text-[10px] tracking-[0.3em] uppercase text-white/40">
            <a href="#" className="hover:text-white transition-colors">Fleet Inquiries</a>
            <a href="#" className="hover:text-white transition-colors">Press Office</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Privacy</a>
          </div>
        </div>
        
        <div className="flex flex-col items-start md:items-end gap-6 text-right">
          <div className="flex gap-8 text-[10px] tracking-[0.2em] uppercase">
            <a href="#" className="hover:opacity-50 transition-opacity">Instagram</a>
            <a href="#" className="hover:opacity-50 transition-opacity">LinkedIn</a>
            <a href="#" className="hover:opacity-50 transition-opacity">X (Twitter)</a>
          </div>
          <div className="text-[9px] tracking-[0.4em] uppercase text-white/20">
            © 2024 JESKO JETS AVIATION GROUP. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
}
