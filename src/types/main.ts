export type windowProps = {
  nodeRef: React.RefObject<HTMLDivElement | null>;
  hideWindow: () => void;
  bringToFront: () => void;
  zIndex: number;
}