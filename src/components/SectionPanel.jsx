import PropTypes from 'prop-types';
import Card from './Card';

export default function SectionPanel({ title, children, className = '' }) {
  return (
    <Card as="section" className={className}>
      {title && <h3 className="text-xl font-black">{title}</h3>}
      <div className="mt-5">{children}</div>
    </Card>
  );
}

SectionPanel.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};
