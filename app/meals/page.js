import Link from 'next/link';
import styles from './meals.module.css';
import { getAllMeals } from '@/lib/meals';
import MealGrid from '@/components/meals/meal-grid';
import { Suspense } from 'react';

const LoadingMeals = () => {
    const meals = getAllMeals();
    return (
        <MealGrid meals={meals} />
    );
}

export default function MealsPage() {

    return (
        <>
            <header className={styles.header}>
                <h1>Delicious meals created {' '}
                    <span className={styles.highlight}>by you</span>
                </h1>
                <p>Choose your favorite recipe</p>
                <p className={styles.cta}>
                    <Link href="/meals/share">Share your own meal</Link>
                </p>
            </header>
            <main className={styles.main}>
                <Suspense fallback={<p className={styles.loading}>Loading...</p>}>
                    <LoadingMeals />
                </Suspense>
            </main>
        </>
    );
}