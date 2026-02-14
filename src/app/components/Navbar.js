import Link from 'next/link';
import Buttton from './Buttton';

const Navbar = () => {

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <Link href="/" style={styles.link}>MyAuthApp</Link>
      </div>
      <ul style={styles.navLinks}>
        <li><Link href="/" style={styles.link}>Home</Link></li>
        <li><Link href="/about" style={styles.link}>About</Link></li>
        <li><Link href="/addtask" style={styles.link}>Add Task </Link></li>
        <li>
          <Buttton/>
        </li>
      </ul>
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 2rem',
    height: '60px',
    backgroundColor: '#333',
    color: '#fff',
    width:'100%'
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
  },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: '20px',
    alignItems: 'center',
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1rem',
  },
  button: {
    backgroundColor: '#0070f3',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '5px',
    cursor: 'pointer',
  }
};

export default Navbar;