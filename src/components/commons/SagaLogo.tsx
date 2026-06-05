import * as React from 'react';
import AspectRatio, { AspectRatioProps } from '@mui/joy/AspectRatio';

export default function SagaLogo(props: AspectRatioProps) {
  const { sx, ...other } = props;
  return (
    <AspectRatio
      ratio="1"
      variant="plain"
      {...other}
      sx={[
        {
          width: 36,
          borderRadius: 'sm',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <div>
        <img 
          src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/travel-logo-design-template-eddb53805c28734c35fcd8b93138d239_screen.jpg?ts=1638203152" 
          alt="SAGA" 
          width={36} 
          height={36} />
      </div>
    </AspectRatio>
  );
}
