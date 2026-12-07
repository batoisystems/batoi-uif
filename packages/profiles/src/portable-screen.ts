/** Experimental screen and event contract shared by the RAD job pilot and its renderer. */
export type PortableScreen =
  | {
      kind: 'list';
      title: string;
      status: string;
      items: readonly { key: string; label: string }[];
      focusItem?: string;
      retryLabel?: string;
    }
  | {
      kind: 'form';
      title: string;
      status: string;
      field: { name: string; label: string; value: string; required: boolean; error?: string };
      submitLabel: string;
      cancelLabel: string;
      busy?: boolean;
    };

export type PortableAction =
  | { type: 'select'; key: string }
  | { type: 'submit'; name: string; value: string }
  | { type: 'cancel' | 'retry' };
