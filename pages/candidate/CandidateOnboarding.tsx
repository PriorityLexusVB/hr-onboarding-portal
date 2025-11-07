
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MOCK_PACKETS, US_STATES } from '../../constants';
import { getRecipientViewUrl } from '../../services/mockApi';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Modal } from '../../components/Modal';

const CheckmarkIcon = () => (
    <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
    </svg>
);

const Step: React.FC<{ title: string; stepNumber: number; isCompleted: boolean; children: React.ReactNode }> = ({ title, stepNumber, isCompleted, children }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${isCompleted ? 'bg-green-500' : 'bg-indigo-600'}`}>
                        {isCompleted ? '✓' : stepNumber}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
                </div>
                {isCompleted && <CheckmarkIcon />}
            </div>
            {!isCompleted && <div className="mt-6 border-t pt-6">{children}</div>}
        </div>
    )
};


const CandidateOnboarding: React.FC = () => {
    const { token } = useParams<{ token: string }>();
    const packet = MOCK_PACKETS.find((p) => p.id === token);

    const [isIntakeFormComplete, setIsIntakeFormComplete] = useState(false);
    const [signingUrl, setSigningUrl] = useState<string | null>(null);
    const [modalTitle, setModalTitle] = useState('');

    const handleStartSigning = async (documentName: string) => {
        const url = await getRecipientViewUrl(documentName);
        setModalTitle(`Signing: ${documentName}`);
        setSigningUrl(url);
    };

    if (!packet) {
        return <div className="text-center p-12"><h2>Invalid onboarding link.</h2></div>;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto py-12 px-4">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-gray-900">Welcome, {packet.name}!</h1>
                    <p className="mt-3 text-lg text-gray-600">Let's get your onboarding completed. Please follow the steps below.</p>
                </div>
                
                <div className="space-y-8">
                    <Step title="Complete Intake Form" stepNumber={1} isCompleted={isIntakeFormComplete}>
                        <form onSubmit={(e) => { e.preventDefault(); setIsIntakeFormComplete(true); }}>
                            <div className="space-y-6">
                                <h4 className="text-lg font-medium text-gray-900 border-b pb-2">Contact Information</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input id="fullName" label="Full Name" defaultValue={packet.name} required/>
                                    <Input id="phone" label="Phone Number" type="tel" required/>
                                </div>
                                <h4 className="text-lg font-medium text-gray-900 border-b pb-2">Address</h4>
                                <Input id="street" label="Street Address" required/>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <Input id="city" label="City" required/>
                                    <Input id="state" label="State" required/>
                                    <Input id="zip" label="ZIP Code" required/>
                                </div>
                                <h4 className="text-lg font-medium text-gray-900 border-b pb-2">Emergency Contact</h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <Input id="ecName" label="Full Name" required/>
                                    <Input id="ecPhone" label="Phone Number" type="tel" required/>
                                    <Input id="ecRel" label="Relationship" required/>
                                </div>
                                <h4 className="text-lg font-medium text-gray-900 border-b pb-2">Tax Information</h4>
                                <div>
                                    <label htmlFor="taxState" className="block text-sm font-medium text-gray-700">Tax State</label>
                                    <select id="taxState" name="taxState" className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
                                        {US_STATES.map(state => <option key={state}>{state}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="mt-8 text-right">
                                <Button type="submit">Save & Continue</Button>
                            </div>
                        </form>
                    </Step>

                    {packet.documents.map((doc, index) => (
                        <Step key={doc.id} title={doc.name} stepNumber={index + 2} isCompleted={doc.status === 'signed'}>
                            <p className="text-gray-600 mb-4">Please review and sign the document.</p>
                            <Button onClick={() => handleStartSigning(doc.name)} disabled={!isIntakeFormComplete}>
                                {isIntakeFormComplete ? 'Start Signing' : 'Complete Step 1 first'}
                            </Button>
                        </Step>
                    ))}
                </div>
            </div>

            <Modal isOpen={!!signingUrl} onClose={() => setSigningUrl(null)} title={modalTitle}>
                {signingUrl && (
                    <iframe
                        src={signingUrl}
                        className="w-full h-full border-0"
                        title={modalTitle}
                    ></iframe>
                )}
            </Modal>
        </div>
    );
};

export default CandidateOnboarding;
