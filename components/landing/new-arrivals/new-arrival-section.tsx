import ComponentHeading from '@/components/common/component-heading-section'
import NewArrivalList from './list'

const NewArrivals = () => {
    return (
        <div className='px-10 py-6'>
            <ComponentHeading
                title='New Arrivals'
                subTitle='Explore our newly added products'
                link='#'
            />
            {/* list */}
            <NewArrivalList />
        </div>
    )
}

export default NewArrivals