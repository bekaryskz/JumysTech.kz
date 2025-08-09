// Добавлена поддержка роли
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user')) || null
  );

  const login = (email, password) => {
    const storedUser = JSON.parse(localStorage.getItem('registeredUser'));
    if (storedUser && storedUser.email === email && storedUser.password === password) {
      setUser(storedUser);
      localStorage.setItem('user', JSON.stringify(storedUser));
      return true;
    }
    return false;
  };

  const register = (name, email, password, role) => {
    const newUser = { name, email, password, role };
    localStorage.setItem('registeredUser', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

