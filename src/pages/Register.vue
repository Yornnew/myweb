<template>
    <div class="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-md">
        <h2 class="text-center text-3xl font-semibold mb-6 text-gray-800">{{ $t('userinfo') }}</h2>
        <Form :validation-schema="validationSchema" @submit="handleSubmit" class="space-y-4">
            <!-- Name Field -->
            <div>
                <label class="block mb-1 text-sm font-medium text-gray-700">{{ $t('name') }}</label>
                <Field name="name" type="text" v-model="form.name"
                    class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    :placeholder="$t('enteryourname')" />
                <ErrorMessage name="name" class="text-red-600 text-sm mt-1" />
            </div>

            <!-- Email Field -->
            <div>
                <label class="block mb-1 text-sm font-medium text-gray-700">{{ $t('email') }}</label>
                <Field name="email" type="email" v-model="form.email"
                    class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    :placeholder="$t('enteryouremail')" />
                <ErrorMessage name="email" class="text-red-600 text-sm mt-1" />
            </div>

            <!-- Age Field -->
            <div>
                <label class="block mb-1 text-sm font-medium text-gray-700">{{ $t('age') }}</label>
                <Field name="age" type="number" v-model="form.age"
                    class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    :placeholder="$t('enteryourage')" />
                <ErrorMessage name="age" class="text-red-600 text-sm mt-1" />
            </div>

            <!--major-->

            <div>
                <label class="block mb-1 text-sm font-medium text-gray-700">{{ $t('major') }}</label>
                <Field name="major" type="text" v-model="form.major"
                    class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    :placeholder="$t('enteryourmajor')" />
                <ErrorMessage name="major" class="text-red-600 text-sm mt-1" />
            </div>


            <!--salary field-->

            <div>
                <label class="block mb-1 text-sm font-medium text-gray-700">{{ $t('salary') }}</label>
                <Field name="salary" type="number" v-model="form.salary"
                    class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    :placeholder="$t('enteryoursalary')" />
                <ErrorMessage name="salary" class="text-red-600 text-sm mt-1" />
            </div>

            <!-- Submit Button -->
            <button type="submit"
                class="w-full py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition duration-200">
                {{ $t('submit') }}
            </button>

            <RouterLink to="/upload">

                <button class=" w-full py-2 bg-green-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition
                    duration-200">
                    Upload File
                </button>
            </RouterLink>

        </Form>
    </div>
</template>

<script>
import axios from 'axios';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

export default {
    name: 'UserForm',
    components: {
        Form,
        Field,
        ErrorMessage
    },
    data() {
        return {
            form: {
                name: '',
                email: '',
                age: '',
                major: '',
                salary: ''
            },
            validationSchema: yup.object(
                {
                    name: yup.string().matches(/^[A-Za-z\s]+$/,
                        'Only alphabet and space is accepted'
                    )
                        .min(3, 'Name must be at least 3 characters')
                        .required('Name is required'),
                    email: yup.string().email('Invalid email').required('Email is required'),
                    age: yup.number().min(10, 'Minimum age of 10').max(120, 'Maximum age of 120').required('Age is required'),
                    major: yup.string()
                        .matches(/^[A-Za-z\s]+$/, 'Only alphabet and space is accepted')
                        .min(3, 'Major must be at least 2 characters').required('Major is required'),
                    salary: yup.number().min(0, 'Salary must be a positive number').required('Salary is required')
                })
        }
    },
    methods: {
        async handleSubmit() {
            console.log('Form submitted:', this.form)
            // You can add validation or API calls here
            try {
                const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/v1/users`, {
                    name: this.form.name,
                    email: this.form.email,
                    age: this.form.age,
                    major: this.form.major,
                    salary: this.form.salary
                })
                console.log('Form submitted successfully:', response.data);
                this.form = {
                    name: '',
                    email: '',
                    age: '',
                    major: '',
                    salary: ''
                };
                alert('User information submitted successfully!');
                this.$router.push('/user'); // Redirect to User page after successful submission
            } catch (error) {
                console.error('Error submitting form:', error);
            }
        }
    }
}
</script>