// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="vs-toolbar">
                        <div className="vs-toolbar__title">Builder</div>

                        <div className="vs-nav">
                            <div className="vs-nav__section">
                                <div className="vs-nav__heading">Inputs</div>
                                <DraggableNode type='customInput' label='Input' layout="row" />
                                <DraggableNode type='text' label='Text' layout="row" />
                            </div>

                            <div className="vs-nav__section">
                                <div className="vs-nav__heading">Logic</div>
                                <DraggableNode type='combine' label='Combine' layout="row" />
                                <DraggableNode type='condition' label='Condition' layout="row" />
                                <DraggableNode type='json' label='JSON Parse' layout="row" />
                                <DraggableNode type='memory' label='Memory' layout="row" />
                            </div>

                            <div className="vs-nav__section">
                                <div className="vs-nav__heading">AI / Tools</div>
                                <DraggableNode type='llm' label='LLM' layout="row" />
                                <DraggableNode type='http' label='HTTP' layout="row" />
                            </div>

                            <div className="vs-nav__section">
                                <div className="vs-nav__heading">Outputs</div>
                                <DraggableNode type='customOutput' label='Output' layout="row" />
                            </div>
                        </div>
        </div>
    );
};
