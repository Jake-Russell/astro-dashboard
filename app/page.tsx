import { AstronomyProvider } from "./components/contexts/AstronomyContext";
import { StarGrade } from "organisms/StarGrade";

const Page = () => {
    return (
        <AstronomyProvider>
            <StarGrade />
        </AstronomyProvider>
    );
};

export default Page;
