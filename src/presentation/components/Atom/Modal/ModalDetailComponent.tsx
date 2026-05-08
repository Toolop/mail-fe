import { getNestedValue } from "../../../../data/utils/get_nested_values";
import { convertHexToRGBA } from "../../../../data/utils/hex_utils";
import ModalComponent from "./ModalComponent";

interface ModalComponentProps {
    isOpen: boolean;
    onClose: () => void;
    columns: Record<string, any>[];
    data: any;
    title: string;
}

export const ModalDetailComponent: React.FC<ModalComponentProps> = ({
    isOpen,
    onClose,
    columns,
    data,
    title,
}) => {
    return (
        <ModalComponent isOpen={isOpen} onClose={onClose} title={title}>
            <div className="flex max-h-[500px] flex-col gap-2 overflow-auto">
                {data && columns.map((column, index) => {
                    let value = column.formatter ? column.formatter(getNestedValue(data, column.accessor)) : getNestedValue(data, column.accessor);

                    switch (column.type) {
                        case "custom-combine-2":
                            let valueRaw2 = getNestedValue(data, column.accessor2);
                            const value2 = column.formatter2 ? column.formatter2(valueRaw2) : valueRaw2;
                            const combinedValue = column.customFormatter ? column.customFormatter(value, value2) : `${value} ${value2}`;
                            return (
                                <div className="flex gap-5" key={index}>
                                    <div className="flex justify-between w-2/5">
                                        <div className="font-medium">
                                            {" "}
                                            <p>{column.header}</p>
                                        </div>
                                        <div className="">
                                            <p>:</p>
                                        </div>
                                    </div>
                                    <div className="font-medium w-3/5">
                                        <p> {combinedValue}</p>
                                    </div>
                                </div>
                            )
                        case "map":
                            return (
                                <div className="flex gap-5" key={index}>
                                    <div className="flex items-center justify-between w-2/5">
                                        <div className="font-medium">
                                            {" "}
                                            <p>{column.header}</p>
                                        </div>
                                        <div className="">
                                            <p>:</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-row gap-2 flex-wrap w-3/5">
                                        {value.map((item: any, index: number) => {
                                            let valueRaw2 = getNestedValue(item, column.accessor2);
                                            const value2 = column.formatter2 ? column.formatter2(valueRaw2) : valueRaw2;
                                            return (
                                                <span
                                                    key={index}
                                                    className="inline-flex items-center justify-between px-2 py-1 text-sm font-medium text-gray-800 bg-gray-100 rounded "
                                                >
                                                    {value2}
                                                </span>
                                            )
                                        })}
                                    </div>
                                </div>
                            )
                        case "badge":
                            const badgeColor = convertHexToRGBA(
                                column.subAccessor
                                    ? value?.[column.subAccessor]?.[column.color ?? ""]
                                    : value?.[column.color ?? ""],
                                0.2
                            );
                            const textColor = column.subAccessor
                                ? value?.[column.subAccessor]?.[column.textColor ?? ""]
                                : value?.[column.textColor ?? ""];
                            const text = column.subAccessor
                                ? value?.[column.subAccessor]?.[column.accessor2 ?? ""]
                                : value?.[column.accessor2 ?? ""];

                            return (
                                <div className="flex gap-5" key={index}>
                                    <div className="flex items-center justify-between w-2/5">
                                        <div className="font-medium">
                                            {" "}
                                            <p>{column.header}</p>
                                        </div>
                                        <div className="">
                                            <p>:</p>
                                        </div>
                                    </div>
                                    <div className="font-medium w-3/5">
                                        <span
                                            className="inline-flex items-center rounded-md px-2 py-1"
                                            style={{ backgroundColor: badgeColor }}
                                        >
                                            <p
                                                style={{ color: textColor }}
                                                className="font-semibold text-nowrap"
                                            >
                                                {" "}
                                                {text}
                                            </p>
                                        </span>
                                    </div>
                                </div>
                            );
                        default:
                            return (
                                <div className="flex gap-5" key={index}>
                                    <div className="flex justify-between w-2/5">
                                        <div className="font-medium">
                                            {" "}
                                            <p>{column.header}</p>
                                        </div>
                                        <div className="">
                                            <p>:</p>
                                        </div>
                                    </div>
                                    <div className="font-medium w-3/5">
                                        <p> {value}</p>
                                    </div>
                                </div>
                            )
                    }
                })}
            </div>
        </ModalComponent>
    );
};

