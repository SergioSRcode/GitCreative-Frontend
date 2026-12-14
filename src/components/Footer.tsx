type Props = {
  onDeleteClick: () => void,
};

export function Footer({ onDeleteClick }: Props) {
  return (
    <footer
      style={{
        marginTop: 'auto',
        paddingTop: 32,
      }}>
      <button
        style={{
          background: 'none',
          border: 'none',
          padding: 0,
          color: '#7e7e7e',
          fontSize: 12,
          cursor: 'pointer',
          textDecoration: 'underline',
        }}
        onClick={onDeleteClick}
      >
        Delete account
      </button>
    </footer>
  );
}