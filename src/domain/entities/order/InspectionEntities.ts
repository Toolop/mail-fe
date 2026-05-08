import { FieldValuesCreateEntities, FieldValuesUpdateEntities } from "../worksheet/FieldValuesEntities";
import { OnSubmitEntities } from "../worksheet/OnSubmitEntities";

export interface InspectionFormProps {
    onCreate: (data: FieldValuesCreateEntities[]) => void;
    onUpdate: (id: number, data: (FieldValuesCreateEntities | FieldValuesUpdateEntities)[]) => void;
    loading: boolean;
    noOrder: string;
    menuId: number;
    state: OnSubmitEntities | null;
}