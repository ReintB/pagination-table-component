import Table from '@/components/table.jsx'

const heading = ['id', 'name', 'number', 'service']

const data = [
  { id: '1', nom: 'John Anderson', number: '671964879', service: 'Business manager' },
  { id: '2', nom: 'Sarah Mitchell', number: '672854921', service: 'Sales Executive' },
  { id: '3', nom: 'Michael Brown', number: '673745832', service: 'Software Engineer' },
  { id: '4', nom: 'Emily Davis', number: '674636743', service: 'HR Manager' },
  { id: '5', nom: 'David Wilson', number: '675527654', service: 'Business Analyst' },
  { id: '6', nom: 'Jessica Taylor', number: '676418565', service: 'Product Manager' },
  { id: '7', nom: 'Robert Jones', number: '677309476', service: 'DevOps Engineer' },
  { id: '8', nom: 'Amanda White', number: '678200387', service: 'UX Designer' },
  { id: '9', nom: 'Christopher Lee', number: '679191298', service: 'Software Engineer' },
  { id: '10', nom: 'Michelle Harris', number: '680082109', service: 'Marketing Manager' },
  { id: '11', nom: 'James Martin', number: '681973010', service: 'Finance Analyst' },
  { id: '12', nom: 'Lisa Thompson', number: '682863921', service: 'Operations Manager' },
  { id: '13', nom: 'Daniel Garcia', number: '683754832', service: 'Data Scientist' },
  { id: '14', nom: 'Karen Rodriguez', number: '684645743', service: 'Quality Assurance' },
  { id: '15', nom: 'Paul Martinez', number: '685536654', service: 'Senior Developer' },
  { id: '16', nom: 'Nancy Johnson', number: '686427565', service: 'Customer Support' },
  { id: '17', nom: 'Mark Sullivan', number: '687318476', service: 'Business manager' },
  { id: '18', nom: 'Patricia Chen', number: '688209387', service: 'System Administrator' },
  { id: '19', nom: 'Steven Williams', number: '689100298', service: 'Security Specialist' },
  { id: '20', nom: 'Donna Anderson', number: '689991209', service: 'Project Manager' },
  { id: '21', nom: 'Gary Taylor', number: '690882110', service: 'Business Analyst' },
  { id: '22', nom: 'Sandra Thomas', number: '691773021', service: 'Content Manager' },
  { id: '23', nom: 'Kevin Jackson', number: '692663932', service: 'Software Engineer' },
  { id: '24', nom: 'Cynthia Moore', number: '693554843', service: 'Marketing Coordinator' },
  { id: '25', nom: 'Jason Martin', number: '694445754', service: 'Database Administrator' },
  { id: '26', nom: 'Kathleen Perez', number: '695336665', service: 'HR Specialist' },
  { id: '27', nom: 'Matthew Evans', number: '696227576', service: 'Solutions Architect' },
  { id: '28', nom: 'Angela Collins', number: '697118487', service: 'Network Engineer' },
  { id: '29', nom: 'Donald Reyes', number: '698009398', service: 'Technical Support' },
  { id: '30', nom: 'Brenda Stewart', number: '698900309', service: 'Business manager' },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 flex flex-col justify-center items-center py-12">
      <div className="w-full max-w-4xl p-4">
        <header className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 py-2">
            Pagination Table
          </h1>
          <p className="text-gray-600 text-sm py-2">Displaying {data.length} records</p>
        </header>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <Table data={data} headings={heading} />
        </div>
      </div>
    </main>
  )
}