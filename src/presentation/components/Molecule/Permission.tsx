import React, { useEffect } from "react";
import { SidebarEntities } from "../../../domain/entities/user/SidebarEntitites";
import ButtonComponent from "../Atom/Button/LoadingButton";
import {
  RoleSidebarEntities,
  RoleSidebarAccessTypes,
  RoleSidebarCreateOrUpdateEntities,
} from "../../../domain/entities/user/RoleSidebarEntities";
import LoadingTruckComponent from "../Atom/NullData/LoadingTruckComponent";
import BasicButtonComponent from "../Atom/Button/BasicButton";
import NotFoundComponent from "../Atom/NullData/NotFoundComponent";
import { useForm, useFieldArray } from "react-hook-form";
import { QuerySidebarEntities } from "../../../domain/entities/master/QuerySidebarEntities";
import ReactSelectDropdownInputFieldComponent from "../Atom/InputField/ReactSelectInput";

interface PermissionProps {
  roleId: number;
  data: RoleSidebarEntities[];
  loading: boolean;
  sidebars: SidebarEntities[];
  queries: QuerySidebarEntities[];
  onSubmit: (roleId: number, data: RoleSidebarCreateOrUpdateEntities[]) => void;
  loadingSubmit: boolean;
  setChange: () => void;
}

type FormPermission = {
  sidebarId: number;
  roleId: number;
  querySidebarId: number | null;
} & {
  [key: string]: boolean | number | null; // needed for dynamic accessors like 'create', 'read', etc.
};

type FormValues = {
  permissions: FormPermission[];
};

export const Permission: React.FC<PermissionProps> = ({
  roleId,
  data,
  sidebars,
  queries,
  loading,
  onSubmit,
  loadingSubmit,
  setChange,
}) => {
  const { register, control, watch, getValues, reset } = useForm<FormValues>({
    defaultValues: {
      permissions: [],
    },
  });

  const { fields, replace } = useFieldArray({
    control,
    name: "permissions",
  });

  const queryOptions: QuerySidebarEntities[] = [
    { id: 0, name: "none", query: "" },
    ...queries
  ]

  const watchPermissions = watch("permissions");

  useEffect(() => {
    if (!loading && sidebars && sidebars.length > 0) {
      const transformedPermissions = sidebars.map((sidebar) => {
        const existing = data.find((d) => d.sidebarId === sidebar.id);
        const base = {
          sidebarId: sidebar.id,
          roleId,
          querySidebarId: existing?.querySidebarId || null,
        };
        const access = RoleSidebarAccessTypes.reduce((acc, accessType) => {
          acc[accessType.accessor] = Boolean( existing ? (existing as any)[accessType.accessor] : false);
          return acc;
        }, {} as Record<string, boolean>);
        return { ...base, ...access };
      });

      replace(transformedPermissions); // Populate the form
    }
  }, [loading, sidebars, data]);

  const handleCheckAll = (checked: boolean) => {
    const updated = watchPermissions.map((perm) => {
      const updatedAccess = RoleSidebarAccessTypes.reduce((acc, access) => {
        acc[access.accessor] = checked;
        return acc;
      }, {} as Record<string, boolean>);
      return { ...perm, ...updatedAccess };
    });
    replace(updated);
  };

  const handleCheckRow = (index: number, checked: boolean) => {
    const updated = [...watchPermissions];
    RoleSidebarAccessTypes.forEach((access) => {
      updated[index][access.accessor] = checked;
    });
    replace(updated);
  };

  const onSubmitForm = () => {
    const values = getValues("permissions").map((perm) => {
      return {
        ...perm,
        querySidebarId: perm.querySidebarId ? Number(perm.querySidebarId) : null,
      } as RoleSidebarCreateOrUpdateEntities;
    });
    onSubmit(roleId, values); // your original onSubmit handler
  };

  if (loading)
    return (
      <div className="w-full h-full flex justify-center items-center">
        <LoadingTruckComponent />
      </div>
    );

  if (sidebars.length === 0)
    return (
      <div className="w-full h-full flex justify-center items-center">
        <NotFoundComponent />
      </div>
    );

  return (
    <form className="flex flex-col gap-7 mt-5" onSubmit={(e) => e.preventDefault()}>
      <div className="w-full flex flex-col text-xs text-gray-700 ">
        <div className="flex items-center justify-between mb-3">
          <h5 className="p-2">Permission</h5>
          <BasicButtonComponent
            onClick={() => {
              reset()
              setChange()
            }}
            children={"Reset"}
            onSubmit={false}
            width="fit"
          />
        </div>
        <table className="w-full text-left table-fixed border-separate border-spacing-y-1 text-text-light dark:text-text-dark">
          <thead className="bg-gray-50 dark:bg-darksurface2 font-bold">
            <tr>
              <th className="p-2 w-[20%]">Menu</th>
              <th className="p-2 text-center w-[10%]">
                <input
                  type="checkbox"
                  checked={
                    watchPermissions.every((perm) =>
                      RoleSidebarAccessTypes.every((a) => perm[a.accessor])
                    )
                  }
                  onChange={(e) => handleCheckAll(e.target.checked)}
                />
              </th>
              {RoleSidebarAccessTypes.map((access) => (
                <th
                  key={access.accessor}
                  className="p-2 text-center"
                  style={{ width: `${50 / RoleSidebarAccessTypes.length}%` }}
                >
                  {access.label}
                </th>
              ))}
              <th className="p-2 text-center w-[15%]">Query</th>
            </tr>
          </thead>
          <tbody>
            {fields.map((field, index) => (
              <tr key={field.id} className="accent-primary dark:accent-darkprimary">
                <td className="p-2 min-w-[100px]">{sidebars[index]?.name}</td>
                <td className="p-2 text-center">
                  <input
                    type="checkbox"
                    checked={RoleSidebarAccessTypes.every(
                      (access) => watchPermissions[index][access.accessor]
                    )}
                    onChange={(e) => handleCheckRow(index, e.target.checked)}
                  />
                </td>
                {RoleSidebarAccessTypes.map((access, _) => (
                  <td
                    key={access.accessor}
                    className="p-2 text-center"
                    style={{ width: `${50 / RoleSidebarAccessTypes.length}%` }}
                  >
                    <input
                      type="checkbox"
                      {...register(`permissions.${index}.${access.accessor}` as const)}
                    />
                  </td>
                ))}
                <td className="p-2 text-center">
                  <ReactSelectDropdownInputFieldComponent
                    control={control}
                    label="Query"
                    isLabel={false}
                    name={`permissions.${index}.querySidebarId`}
                    data={queryOptions}
                    value="id"
                    column="name"
                    useMinWidth={false}
                    mapNullTo={0}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ButtonComponent onClick={onSubmitForm} loading={loadingSubmit}>
        Simpan
      </ButtonComponent>
    </form>
  );
};