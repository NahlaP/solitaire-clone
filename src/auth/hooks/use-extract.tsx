import { usePathname } from "next/navigation";
import { useRouter } from "next/router"

const useExtract = () => {

  const router = useRouter();
  const pathName = usePathname();

  /**
   * Function to extract information from the current path
   */
  const extractInformation = () => {
    router.push(
      `${pathName}/edit`
    )
  }

  return extractInformation;
}

export default useExtract;