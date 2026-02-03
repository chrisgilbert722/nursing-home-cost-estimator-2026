import { NursingHomeCostInput } from '../logic/nursingHomeCostCalculations';

interface InputCardProps {
    inputs: NursingHomeCostInput;
    onInputChange: (newInputs: Partial<NursingHomeCostInput>) => void;
}

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    return (
        <div className="card">
            <label htmlFor="roomType">Room Type</label>
            <select
                id="roomType"
                value={inputs.roomType}
                onChange={(e) => onInputChange({ roomType: e.target.value as NursingHomeCostInput['roomType'] })}
            >
                <option value="semi-private">Semi-private room</option>
                <option value="private">Private room</option>
            </select>

            <label htmlFor="medicalCare">Level of Medical Care</label>
            <select
                id="medicalCare"
                value={inputs.medicalCare}
                onChange={(e) => onInputChange({ medicalCare: e.target.value as NursingHomeCostInput['medicalCare'] })}
            >
                <option value="custodial">Basic custodial care</option>
                <option value="skilled">Skilled nursing care</option>
                <option value="intensive">Intensive medical care</option>
            </select>

            <label htmlFor="lengthOfStay">Length of Stay</label>
            <select
                id="lengthOfStay"
                value={inputs.lengthOfStay}
                onChange={(e) => onInputChange({ lengthOfStay: e.target.value as NursingHomeCostInput['lengthOfStay'] })}
            >
                <option value="short-term">Short-term (rehab)</option>
                <option value="long-term">Long-term</option>
            </select>

            <label htmlFor="specializedCare">Specialized Care</label>
            <select
                id="specializedCare"
                value={inputs.specializedCare}
                onChange={(e) => onInputChange({ specializedCare: e.target.value as NursingHomeCostInput['specializedCare'] })}
            >
                <option value="none">None</option>
                <option value="memory">Memory care</option>
                <option value="rehab">Rehabilitation therapy</option>
            </select>

            <label htmlFor="paymentMethod">Payment Method</label>
            <select
                id="paymentMethod"
                value={inputs.paymentMethod}
                onChange={(e) => onInputChange({ paymentMethod: e.target.value as NursingHomeCostInput['paymentMethod'] })}
            >
                <option value="private">Private pay</option>
                <option value="ltc-insurance">Long-term care insurance</option>
                <option value="medicaid">Medicaid (partial coverage)</option>
            </select>

            <label htmlFor="region">Region</label>
            <select
                id="region"
                value={inputs.region}
                onChange={(e) => onInputChange({ region: e.target.value as NursingHomeCostInput['region'] })}
            >
                <option value="low">Low-cost area</option>
                <option value="average">Average</option>
                <option value="high">High-cost metro</option>
            </select>
        </div>
    );
}
