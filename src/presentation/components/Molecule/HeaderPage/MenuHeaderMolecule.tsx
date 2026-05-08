import { MenuEntities } from "../../../../domain/entities/menu/MenuEntities";

interface props {
  data: MenuEntities;
}

export const MenuHeaderMolecule: React.FC<props> = ({ data }) => {
  return (
    <div className="flex flex-col w-full">
      <div className=" w-full flex gap-5 flex-wrap  items-center justify-start">
        <div className="w-10">
          <img src={data.icon} alt="" />
        </div>
        <h5 className="text-nowrap">{data.name} - Certificate Template</h5>
      </div>

      <div className="flex mt-5 flex-wrap">
        <p className="bg-blue-100 text-blue-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
          {data.typeMenu.name}
        </p>
        <p className="bg-gray-100 text-gray-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300">
          {data.ATTRIBUTE3}
        </p>
        {data.StatusAvalaible && (
          <p className="bg-green-100 text-green-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-green-700 dark:text-green-300">
            Validation Menu
          </p>
        )}
        {data.AcceptanceAvailable && (
          <p className="bg-yellow-100 text-yellow-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-yellow-700 dark:text-yellow-300">
            Acceptance Menu
          </p>
        )}
      </div>
    </div>
  );
};
