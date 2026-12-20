import AdminLayout from "@/components/admin/AdminLayout";
import ApiKeysContainer from "@/components/admin/api-keys/ApiKeysContainer";
import { generateMetadata } from "@/utils/title";

export const metadata = generateMetadata("NewScout — Admin API Keys");

const AdminAPIKeysPage = () => {
  return (
    <AdminLayout>
      <ApiKeysContainer />
    </AdminLayout>
  );
};

export default AdminAPIKeysPage;
