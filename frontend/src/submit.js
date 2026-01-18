// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { Toast } from './Toast';

export const SubmitButton = () => {
    const nodes = useStore((s) => s.nodes);
    const edges = useStore((s) => s.edges);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);

    const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || 'http://127.0.0.1:8000';
    const parseUrl = `${apiBaseUrl}/pipelines/parse`;

    const onSubmit = async () => {
        setError(null);
        try {
            setIsSubmitting(true);
            const res = await fetch(parseUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

            const contentType = res.headers.get('content-type') || '';

            if (contentType.includes('text/html')) {
                throw new Error(
                    `Backend not reachable. Make sure it's running on ${apiBaseUrl}`
                );
            }

            if (!res.ok) {
                const text = await res.text();
                throw new Error(text || `Request failed (${res.status})`);
            }

            const { num_nodes, num_edges, is_dag } = await res.json();
            window.alert(
                `Pipeline parsed!\n\n` +
                    `• Nodes: ${num_nodes}\n` +
                    `• Edges: ${num_edges}\n` +
                    `• DAG: ${is_dag ? 'Yes (acyclic)' : 'No (cycle detected)'}`
            );
        } catch (err) {
            const message = err?.message?.includes('Failed to fetch')
                ? `Backend not reachable. Start it with: py -m uvicorn main:app --port 8000`
                : err?.message || 'Unknown error';
            setError(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <div className="vs-submit">
                <button
                    className="vs-button vs-button--primary"
                    type="button"
                    onClick={onSubmit}
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                >
                    {isSubmitting ? 'Submitting…' : 'Submit pipeline'}
                </button>
            </div>
            {error && (
                <Toast
                    message={error}
                    type="error"
                    duration={8000}
                    onClose={() => setError(null)}
                />
            )}
        </>
    );
};
