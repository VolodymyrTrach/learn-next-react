'use client';
export default function ErrorPage({ error }) {
    return (
        <div className="error">
            <h1>Something went wrong</h1>
            <p>{"An unexpected error has occurred."}</p>
        </div>
    );
}