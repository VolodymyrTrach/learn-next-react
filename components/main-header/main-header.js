import logo from '@/assets/logo.png'
import Link from 'next/link';
import Image from 'next/image';
import styles from './main-header.module.css';

import UserLink from '@/components/link/link';
import MainHeaderBackground from '@/components/main-header-background/main-header-background';


const Header = () => {
    return (
        <>
         <MainHeaderBackground />
        <header className={styles.header}>
            <Link href="/" className={styles.logo}>
                <Image src={logo} alt="NextLevel Food Logo" priority />
                Next Level Food
            </Link>
            <nav className={styles.nav}>
                <ul>
                    <li>
                        <UserLink href="/meals">Browse Meals</UserLink>
                    </li>
                    <li>
                        <UserLink href="/community">Foodies Community</UserLink>

                    </li>
                </ul>
            </nav>
        </header >
        </>
    );
};
export default Header; 