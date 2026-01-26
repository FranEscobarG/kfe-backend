export const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
    const styles = {
        primary: 'bg-green-600 hover:bg-green-700 text-white',
        danger: 'bg-red-600 hover:bg-red-700 text-white',
        secondary: 'bg-blue-600 hover:bg-blue-700 text-white',
    };
    return (
        <button 
            onClick={onClick} 
            className={`px-4 py-2 rounded font-bold transition-colors ${styles[variant]} ${className}`}
        >
            {children}
        </button>
    );
};