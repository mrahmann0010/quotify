import UserBox from "../_components/userComponents/userBox";

function page() {
    return (
        <section>
            <p className="text-4xl font-bold p-4 text-red-500">This is Quotesby</p>
            {/* Data is fetched in this component and then displayed */}
            <UserBox />
        </section>
    )
}

export default page;
