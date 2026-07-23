import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function useLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('flyfar_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Por favor, preencha o e-mail e a senha.');
      return;
    }

    if (password.length < 4) {
      setError('A senha deve conter no mínimo 4 caracteres.');
      return;
    }

    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const userData = {
        name: email.split('@')[0].toUpperCase(),
        email: email,
        role: 'Administrador de Viagens',
        loggedInAt: new Date().toISOString(),
      };

      if (rememberMe) {
        localStorage.setItem('flyfar_user', JSON.stringify(userData));
      }
      setUser(userData);
      setIsLoading(false);
      navigate('/');
    }, 600);
  };

  const handleLogout = () => {
    localStorage.removeItem('flyfar_user');
    setUser(null);
    navigate('/login');
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    rememberMe,
    setRememberMe,
    isLoading,
    error,
    user,
    handleSubmit,
    handleLogout,
  };
}

export default useLogin;
