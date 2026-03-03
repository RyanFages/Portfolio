import Link from 'next/link';

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export default function Button({ href, children, variant = 'primary' }: ButtonProps) {
  const baseStyle = "px-6 py-3 rounded-lg font-medium transition-colors duration-200";
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200"
  };

  return (
    <Link 
      href={href} 
      className={`${baseStyle} ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}