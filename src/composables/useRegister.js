import { ref, computed, watch } from 'vue';
import { useRouter } from 'vue-router';
import { toSlug } from '@/utils/stringUtils'; 

export function useRegister() {
    const router = useRouter();
    const currentStep = ref(1);
    const showSuccess = ref(false);
    
    const isManualSubdomain = ref(false);
    const isManualEmail = ref(false);

    const formData = ref({
        centerName: '',
        subdomain: '',
        adminName: '',
        email: '',
        phone: '',
        password: '',
        scale: 'Dưới 100 học viên',
        language: 'Tiếng Việt',
        taxCode: '',
        address: '',
        trainingTypes: ['Ngoại ngữ'], 
        branding: { color: '#2563eb' },
        selectedPlan: 'pro', 
        paymentMethod: 'transfer'
    });

    watch(() => formData.value.centerName, (newName) => {
        if (!newName) return;
        
        const slug = toSlug(newName);

        if (!isManualSubdomain.value) {
            formData.value.subdomain = slug;
        }
        if (!isManualEmail.value) {
            formData.value.email = `admin@${slug}.educenter.vn`; 
        }
    });

    // --- LOGIC CHUYỂN BƯỚC ---
    const nextStep = () => {
        // Validate đơn giản
        if (currentStep.value === 1) {
            if (!formData.value.centerName || !formData.value.subdomain || !formData.value.email || !formData.value.password) {
                alert("Vui lòng điền đầy đủ thông tin bắt buộc!");
                return;
            }
        }
        if (currentStep.value < 3) currentStep.value++;
    };

    const prevStep = () => {
        if (currentStep.value > 1) currentStep.value--;
    };

    const goToStep = (step) => {
        currentStep.value = step;
    };

    const progressPercentage = computed(() => (currentStep.value - 1) * 50);

    const handleRegister = async () => {
        console.log("Submitting to API:", formData.value);
        
        showSuccess.value = true;
        setTimeout(() => {
            router.push('/login'); 
        }, 2000);
    };

    return {
        currentStep,
        showSuccess,
        formData,
        isManualSubdomain, 
        isManualEmail,     
        nextStep,
        prevStep,
        goToStep,
        progressPercentage,
        handleRegister
    };
}