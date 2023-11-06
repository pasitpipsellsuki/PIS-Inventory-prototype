const validateName = async (value: string) => {
    nameErrorMessage.value = '';
    isValidating.value = true;

    if (nameTimer.value !== null) {
        clearTimeout(nameTimer.value);
    }

    nameTimer.value = setTimeout(async () => {
        if (value && value !== editingAPIKey.value) {
            const params : apiKeySearchWord = {
                keyword: value,
            };
            try {
                await apiKeys.checkAvailableAPIKeyName(params);
            } catch (e: any) {
                if (e.message.includes('api key name not available')) {
                    nameErrorMessage.value = 'This API key name already exists. Please enter again.';
                   
                }
            }
            isValidating.value = false;
        }
    }, 200);
}

const isValidating = ref(false)
let nameErrorMessage = ref('')
const nameTimer = ref<number | any>(null);

// <div class="mt-2">
//                             <div
//                                 class="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
//                                 <!-- @TODO: MAKE CUSTOM COMPONENT FOR INPUT -->
//                                 <input v-model="formData.name" type="text" name="username" id="username"
//                                     autocomplete="username"
//                                     class="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6 pl-2"
//                                     placeholder="API Key Name" :error-messages="nameErrorMessage"
//                                     @input="validateName(formData.name)" />
//                             </div>
//                         </div>
//                         <div v-if="nameErrorMessage" class="text-red-500 mt-1">
//                             {{ nameErrorMessage }}
// </div