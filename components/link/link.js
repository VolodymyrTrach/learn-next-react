'use client';

import { usePathname } from 'next/navigation';

import style from './link.module.css';
import Link from 'next/link';

const UserLink = ({ href, children }) => {
    const path = usePathname();
    console.log(path)
    return <Link href={href} className={path === href ? style.active : ''}>{children}</Link>;
}

export default UserLink;    