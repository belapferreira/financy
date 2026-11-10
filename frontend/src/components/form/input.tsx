import type { ReactNode } from 'react';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group';

interface InputProps extends React.ComponentProps<'input'> {
  icon?: ReactNode;
}

export const Input = (props: InputProps) => {
  const { icon, ...rest } = props;

  return (
    <InputGroup>
      <InputGroupInput {...rest} />

      <InputGroupAddon className="text-gray-400 pr-2 pl-3">
        {icon}
      </InputGroupAddon>
    </InputGroup>
  );
};
