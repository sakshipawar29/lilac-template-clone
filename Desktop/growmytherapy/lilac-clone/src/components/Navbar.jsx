export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      
      {/* 1. FORCE PADDING: This keeps content away from the screen edges */}
      <div 
        className="flex justify-between items-center" 
        style={{ padding: '40px 96px' }} 
      >

        {/* Logo */}
        <div className="text-[22px] font-medium text-[#1f3b1f]">
          Lilac Template
        </div>

        {/* 2. FORCE GAP: This separates Blog and Contact manually */}
        <div 
          className="flex items-center text-[24px] font-medium text-[#1f3b1f]"
          style={{ display: 'flex', gap: '50px' }}
        >
          <a href="#" className="hover:opacity-70 transition">
            Blog
          </a>
          <a href="#" className="hover:opacity-70 transition">
            Contact
          </a>
        </div>

      </div>
    </nav>
  );
}