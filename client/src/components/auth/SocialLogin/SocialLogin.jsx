import Button from '../../common/Button/Button';
import { FiGithub } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

const SocialLogin = () => {
  return (
    <div className="space-y-3">
      <div className="relative my-6">
        <hr className="border-gray-200 dark:border-gray-700" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 px-3 text-sm text-gray-500">or continue with</span>
      </div>
      <Button variant="secondary" fullWidth className="flex items-center justify-center gap-2">
        <FcGoogle /> Google
      </Button>
      <Button variant="secondary" fullWidth className="flex items-center justify-center gap-2">
        <FiGithub /> GitHub
      </Button>
    </div>
  );
};

export default SocialLogin;