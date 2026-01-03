import { contacts } from '../data/dummydata';

const Contacts = () => {
  return (
    // Add left margin for sidebar and top padding for navbar
    <div className="ml-64 md:ml-40 px-4 pt-28">
      <h2 className="text-xl font-bold mb-4 text-center">Contacts</h2>

      <div className="space-y-4 max-w-6xl mx-auto">
        {contacts.map(contact => (
          <div
            key={contact.id}
            className="flex items-center gap-4 p-4 border rounded-lg shadow-sm"
          >
            <img
              src={contact.avatar}
              alt={contact.name}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <p className="font-semibold">{contact.name}</p>
              <p className="text-sm text-gray-500">
                {contact.phone} | {contact.email}
              </p>
              <p
                className={`text-xs ${
                  contact.status === 'active' ? 'text-green-600' : 'text-gray-400'
                }`}
              >
                {contact.status}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Contacts;
