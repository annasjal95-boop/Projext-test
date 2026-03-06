'use client';

import { useState } from 'react';
import {
  Section,
  Button,
  AvatarWrapper,
  AvatarCircle,
  AvatarImg,
  AvatarOverlay,
  Row,
  Label,
  IconMailbox,
} from './styled';

type ProjectButtonProps = {
  fullWidth?: boolean;
};

const ProjectButton = ({ fullWidth = false }: ProjectButtonProps) => {
  const [status, setStatus] = useState(true);

  return (
    <Section $fullWidth={fullWidth}>
      <Button
        $status={status}
        $fullWidth={fullWidth}
        onClick={() => setStatus(!status)}
      >
        <AvatarWrapper>
          <AvatarCircle />
          <AvatarImg />
          <AvatarOverlay />
        </AvatarWrapper>
        <Row $fullWidth={fullWidth}>
          <Label $status={status} $fullWidth={fullWidth}>
            Start a project
          </Label>
          <IconMailbox $status={status} />
        </Row>
      </Button>
    </Section>
  );
};

export default ProjectButton;
