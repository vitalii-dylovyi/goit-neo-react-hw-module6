import { useSelector } from 'react-redux';
import { memo, useDeferredValue } from 'react';

import Contact from '../Contact';

const ContactList = memo(() => {
  const filter = useSelector((state) => state.filters.name);
  const contacts = useSelector((state) => state.contacts.items);

  const deferredFilter = useDeferredValue(filter);

  const visibleContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(deferredFilter.toLowerCase())
  );

  return (
    <div className='gap-4 flex flex-col flex-wrap'>
      {visibleContacts.map((i) => (
        <Contact data={i} key={i.id} />
      ))}
    </div>
  );
});

export default ContactList;
