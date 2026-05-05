import { Widget } from '@typeform/embed-react';

const FORM_ID = 'fCvjXoyO';

export default function TypeFormEmbed({ onSubmit }) {
  return (
    <Widget
      id={FORM_ID}
      onSubmit={onSubmit}
      style={{ width: '100%', height: '100%' }}
      hideFooter
      hideHeaders
      opacity={0}
    />
  );
}
