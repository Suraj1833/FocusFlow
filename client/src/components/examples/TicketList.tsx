import TicketList, { TicketListItem } from '../TicketList';

//todo: remove mock functionality
const mockTickets: TicketListItem[] = [
  {
    key: 'DEV-123',
    title: 'Implement user authentication system',
    priority: 'high',
    type: 'story',
    assignee: 'John Doe',
    status: 'in-progress',
    estimate: '8h'
  },
  {
    key: 'DEV-124',
    title: 'Fix login button not responding on mobile',
    priority: 'highest',
    type: 'bug',
    assignee: 'Jane Smith',
    status: 'todo',
    estimate: '2h'
  },
  {
    key: 'DEV-125',
    title: 'Add user profile page',
    priority: 'medium',
    type: 'story',
    parent: 'EPIC-12',
    assignee: 'John Doe',
    status: 'todo',
    estimate: '5h'
  },
  {
    key: 'DEV-126',
    title: 'Update API documentation',
    priority: 'low',
    type: 'task',
    assignee: 'Mike Johnson',
    status: 'done',
    estimate: '3h'
  }
];

export default function TicketListExample() {
  return (
    <div className="p-6">
      <TicketList 
        tickets={mockTickets}
        currentFocusTicket="DEV-123"
        onSelectTicket={(ticket) => console.log('Selected ticket:', ticket)}
      />
    </div>
  );
}