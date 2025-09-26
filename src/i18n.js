import {createI18n} from 'vue-i18n'



const i18n = createI18n({
    locale: 'en',
    fallbackLocale: 'khm',
    messages: {
        en: {
            hello: 'hello world',
            about: 'About',
            register: 'Register',
            users: 'Users',
            services: 'Services',
            projects: 'Projects',
            setting: 'Setting',
            files: 'Files',
            productTitle: 'Welcome to our project',
            contact: 'Contact Us',
            login: 'Login',
            careers: 'Careers',
            history: 'History',
            userinfo: 'User Information',
            name: 'Name',
            email: 'Email',
            age: 'Age',
            major: 'Major',
            salary: 'Salary',
            password: 'Password',
            submit: 'Submit',
            enteryourname: 'Enter your name',
            enteryouremail: 'Enter your email',
            enteryourage: 'Enter your age',
            enteryourmajor: 'Enter your major',
            enteryoursalary: 'Enter your salary',
            enteryourpassword: 'Enter your password',
            errorname: 'Only alphabet and space is accepted',
            erroremail: 'Invalid email address',
            errorage: 'Only number is accepted',
            errormajor: 'Only alphabet and space is accepted',
            errorsalary: 'Only number is accepted',
            errorpassword: 'Invalid password'
            

        },
        khm: {
            hello: 'សួស្តី​ពិភពលោក',
            about: 'ឯកឧត្តមអាចអានបាន',
            register: 'សូមឯកឧត្តម​អញ្ជើញចុះឈ្មោះ',
            users: 'គណនីឯកឧត្តម',
            services: 'សេវាកម្ម',
            projects: 'គម្រោង',
            setting: 'ការកំណត់',
            files: 'ឯកសារ',
            productTitle: 'សូមស្វាគមន៍មកកាន់គម្រោងរបស់យើង',
            contact: 'ទំនាក់ទំនង',
            login: 'ឯកឧត្តមសូមចូល',
            careers: 'អាជីព',
            history: 'ប្រវត្តិ',
            userinfo: 'សូមគោរពអញ្ជើញបំពេញព័ត៌មានរបស់ឯកឧត្តម',
            name: 'រហ័សនាម',
            email: 'អាស័យដ្ឋានអេលិចត្រូនិច',
            age: 'ព្រះវស្សា',
            major: 'តួនាទីភារកិច្ច',
            salary: 'លុយខែ',
            password: 'ពាក្យអាថ៌កំបាំង',
            submit: 'បញ្ជូន',
            enteryourname: 'សូមបញ្ចូលរហ័សនាម',
            enteryouremail: 'សូមបញ្ចូលអាស័យដ្ឋានអេលិចត្រូនិច',
            enteryourage: 'សូមបញ្ចូលព្រះវស្សា',
            enteryourmajor: 'សូមបញ្ចូលតួនាទីភារកិច្ច',
            enteryoursalary: 'សូមបញ្ចូលលុយខែ',
            enteryourpassword: 'សូមបញ្ចូលពាក្យអាថ៌កំបាំង',
            errorname: 'អាហ្នឹងគេដាក់តែអក្សរព្យញ្ជនៈនិងចន្លោះបានប៉ុណ្ណោះ',
            erroremail: 'អាហ្នឹងគេដាក់តែអាស័យដ្ឋានអេលិចត្រូនិចបានប៉ុណ្ណោះ',
            errorage: 'អាហ្នឹងគេដាក់តែលេខទេ',
            errormajor: 'អាហ្នឹងគេដាក់តែអក្សរព្យញ្ជនៈនិងចន្លោះបានប៉ុណ្ណោះ',
            errorsalary: 'អាហ្នឹងគេដាក់តែលេខទេ',
            errorpassword: 'អាហ្នឹងគេដាក់តែអក្សរព្យញ្ជនៈនិងចន្លោះបានប៉ុណ្ណោះ'


        }
    }
}
)

export default i18n;