// submit.js

import { useState } from 'react';
import { useStore } from './store';

export const SubmitButton = () => {
    const nodes = useStore((s) => s.nodes);
    const edges = useStore((s) => s.edges);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onSubmit = async () => {
        try {
            setIsSubmitting(true);
            const res = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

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
            window.alert(
                `Could not parse pipeline.\n\n${err?.message || 'Unknown error'}\n\n` +
                    `Tip: make sure the backend is running on http://localhost:8000`
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="vs-submit">
            <button
                className="vs-button vs-button--primary"
                type="button"
                onClick={onSubmit}
                disabled={isSubmitting}
            >
                {isSubmitting ? 'Submitting…' : 'Submit pipeline'}
            </button>
        </div>
    );
};
