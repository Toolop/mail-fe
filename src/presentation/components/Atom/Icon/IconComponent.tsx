import React, { useState, useEffect, FunctionComponent } from "react";
import * as FaIcon from "react-icons/fa";
import * as MdIcon from "react-icons/md";

// Define the type for the icon import function
type IconImportFunction = () => Promise<{ [key: string]: FunctionComponent }>;

const iconSets: { [key: string]: IconImportFunction } = {
  fa: async () => FaIcon,
  md: async () => MdIcon,
  // Add other icon sets here as needed
};

const getIconComponent = async (
  iconSet: string,
  iconName: string
): Promise<FunctionComponent | null> => {
  const importIcons = iconSets[iconSet];
  if (!importIcons) {
    return null;
  }

  const icons = await importIcons();
  return icons[iconName] || null;
};

interface IconRendererProps {
  iconSet: string;
  iconName: string;
}

const IconRenderer: React.FC<IconRendererProps> = ({ iconSet, iconName }) => {
  const [IconComponent, setIconComponent] = useState<FunctionComponent | null>(
    null
  );

  useEffect(() => {
    let isMounted = true;

    getIconComponent(iconSet, iconName).then((component) => {
      if (isMounted) {
        setIconComponent(() => component);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [iconSet, iconName]);

  return IconComponent ? <IconComponent /> : <span>Icon not found</span>;
};
export default IconRenderer;
