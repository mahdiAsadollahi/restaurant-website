import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import DeleteModal from '../../Components/DeleteModal/DeleteModal'
import EditModal from '../../Components/EditModal/EditModal'
import Swal from 'sweetalert2'
import LoaderSpinner from '../../Components/LoaderSpinner/LoaderSpinner'
import { BiSearchAlt2 } from 'react-icons/bi'
import { BiTrash } from 'react-icons/bi'
import { RiEditCircleLine } from 'react-icons/ri'
import AddUserModal from '../../Components/AddUserModal/AddUserModal'


export default function ProductsCms() {
    const [productCms, setProductCms] = useState([])
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [componentNeedChange, setComponentNeedChange] = useState(false)
    const [showAddUserModal, setShowAddUserModal] = useState(false)
    const [productSelected, setProductSelected] = useState([])
    const [isImageLoaded, setIsImageLoaded] = useState(false)

    const [editModalProductName, setEditModalProductName] = useState("")
    const [editModalProductdescription, setEditModalProductDescription] = useState("")
    const [editModalProductCount, setEditModalProductCount] = useState("")
    const [editModalProductPrice, setEditModalProductPrice] = useState("")
    const [editModalProductImageAddress, setEditModalProductImageAddress] = useState("")

    const [newProductName, setNewProductName] = useState("")
    const [newProductDescription, setNewProductDescription] = useState("")
    const [newProductCount, setNewProductCount] = useState("")
    const [newProductPrice, setNewProductPrice] = useState("")
    const [newProductImageAddress, setNewProductImageAddress] = useState("")

    const [searchValue, setSearchValue] = useState('')
    const [copyProductsArray, setCopyProductsArray] = useState([])

    useEffect(() => {
        fetch('http://localhost:3000/products')
            .then(res => res.json())
            .then(data => {
                setProductCms(data)
                setComponentNeedChange(false)
            })
    }, [componentNeedChange])

    const deleteModalYesBtnHandler = () => {

        fetch(`http://localhost:3000/products/${productSelected.id}`, {
            method: "DELETE",
        }).then(res => res.json())
            .then(data => {
                Swal.fire({
                    title: "delete product success",
                    icon: "success",
                    confirmButtonText: "OK"
                });
                setShowDeleteModal(false)
                setComponentNeedChange(true)
            })
    }

    const deleteModalNoBtnHandler = () => {
        setShowDeleteModal(false)
    }

    const editModalEditBtnHandler = () => {
        const newInfoProduct = {
            image: editModalProductImageAddress,
            name: editModalProductName,
            description: editModalProductdescription,
            quantity: Number(editModalProductCount),
            price: Number(editModalProductPrice),
            star: 5,
            comments: productSelected.comments
        }



        fetch(`http://localhost:3000/products/${productSelected.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newInfoProduct)
        })
            .then(res => res.json())
            .then(data => {
                setEditModalProductName("")
                setEditModalProductDescription("")
                setEditModalProductCount("")
                setEditModalProductPrice("")
                setEditModalProductImageAddress("")
                Swal.fire({
                    title: "edit product info success",
                    icon: "success",
                    confirmButtonText: "OK"
                });
                setComponentNeedChange(true)
                setShowEditModal(false)
            })

    }
    const editModalCloseBtnHandelre = () => {

        setShowEditModal(false)
    }

    const imageIsLoadFunc = () => setIsImageLoaded(true)


    const addNewUserModalFunc = () => {
        const newProduct = {
            name: newProductName,
            description: newProductDescription,
            quantity: Number(newProductCount),
            price: Number(newProductPrice),
            image: newProductImageAddress,
            star: 4,
            comments: [
                {
                    "id": 1,
                    "userName": "ali",
                    "comment": "comment text ..."
                }
            ]
        }

        fetch('http://localhost:3000/products', {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newProduct)
        }).then(res => res.json())
            .then(data => {
                setNewProductName("")
                setNewProductDescription("")
                setNewProductCount("")
                setNewProductPrice("")
                setNewProductImageAddress("")

                Swal.fire({
                    title: "add new product success",
                    icon: "success",
                    confirmButtonText: "OK"
                });
                setComponentNeedChange(true)
            })
        setShowAddUserModal(false)
    }
    const addNewUserCloseModalFunc = () => {
        setShowAddUserModal(false)
    }

    const searchInProductsFunc = () => {
        let newArray = productCms.filter(item => item.name.toLowerCase().includes(searchValue.toLowerCase()))
        setProductCms(newArray)
    }


    return (

        <div>
            <div className='p-3 md:p-5 space-y-5'>

                <div>
                    <h1 className='text-xl font-bold font-inter text-blue-500 my-2 pl-3'>Products</h1>
                    <span className='flex items-center space-x-2 justify-between'>
                        <span className='bg-white w-3/6 sm:w-4/6 p-2 space-x-2 rounded-lg flex items-center text-gray-600'>
                            <BiSearchAlt2 />
                            <input
                                onFocus={() => setCopyProductsArray(productCms)}
                                onBlur={() => setProductCms(copyProductsArray)}
                                onChange={(event) => {
                                    setSearchValue(event.target.value)
                                    searchInProductsFunc()
                                }}
                                value={searchValue}
                                type="text" placeholder='search product name ...' className='font-inter w-full focus:outline-none' />
                        </span>
                        <button
                            className='bg-blue-500 text-white w-3/6 sm:w-2/6 font-inter md:font-bold rounded-lg px-2 py-1 sm:px-3 border-2 border-blue-500 transition-colors hover:bg-transparent hover:text-blue-500'
                            onClick={() => setShowAddUserModal(true)}
                        >
                            Add product +
                        </button>
                    </span>
                </div>


                <div className='bg-white rounded-md w-full'>
                    <div className='p-3'>
                        <h3 className='font-inter text-gray-600'>List of users</h3>
                        <p className='font-inter text-gray-400 text-xs'>Lorem ipsum  lorem oujuhn</p>
                    </div>

                    <hr />

                    <div className='overflow-x-auto'>
                        <table class="table-auto w-full">
                            <thead class="text-xs font-semibold uppercase text-gray-400 bg-gray-50">
                                <tr>
                                    <th class="p-2 whitespace-nowrap">
                                        <div class="font-semibold text-left">id</div>
                                    </th>
                                    <th class="p-2 whitespace-nowrap">
                                        <div class="font-semibold text-left">name</div>
                                    </th>
                                    <th class="p-2 whitespace-nowrap">
                                        <div class="font-semibold text-left">image</div>
                                    </th>
                                    <th class="p-2 whitespace-nowrap">
                                        <div class="font-semibold text-center">quantity</div>
                                    </th>
                                    <th class="p-2 whitespace-nowrap">
                                        <div class="font-semibold text-center">price</div>
                                    </th>
                                    <th class="p-2 whitespace-nowrap">
                                        <div class="font-semibold text-center">actions</div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody class="text-sm divide-y divide-gray-100">
                                {
                                    productCms.map(product => (
                                        <tr key={product.id}>
                                            <td class="p-2 whitespace-nowrap">
                                                <div class="text-left">{product.id}</div>
                                            </td>
                                            <td class="p-2 whitespace-nowrap">
                                                <div class="text-left">{product.name}</div>
                                            </td>
                                            <td class="p-2 whitespace-nowrap">
                                                <div class="text-left font-medium text-green-500">
                                                    <img onLoad={imageIsLoadFunc} src={product.image} alt="product image" className='w-1/2' />
                                                    {
                                                        !isImageLoaded && (
                                                            <LoaderSpinner />
                                                        )
                                                    }
                                                </div>
                                            </td>
                                            <td class="p-2 whitespace-nowrap">
                                                <div class="text-center">{product.quantity}</div>
                                            </td>
                                            <td class="p-2 whitespace-nowrap">
                                                <div class="text-center">{product.price}</div>
                                            </td>
                                            <td class="p-2 whitespace-nowrap text-lg text-center space-x-4">
                                                <button
                                                    className='text-gray-400 text-xl transition-colors hover:text-gray-800'
                                                    onClick={() => {
                                                        setProductSelected(product)
                                                        setEditModalProductName(product.name)
                                                        setEditModalProductDescription(product.description)
                                                        setEditModalProductCount(product.quantity)
                                                        setEditModalProductPrice(product.price)
                                                        setEditModalProductImageAddress(product.image)
                                                        setShowEditModal(true)
                                                    }}
                                                >
                                                    <RiEditCircleLine />
                                                </button>
                                                <button
                                                    className='text-gray-400 text-xl transition-colors hover:text-gray-800'
                                                    onClick={() => {
                                                        setProductSelected(product)
                                                        setShowDeleteModal(true)
                                                    }}
                                                >
                                                    <BiTrash />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>


                </div>

            </div>


            {
                showAddUserModal && (
                    <AddUserModal addNewUserModalFunc={addNewUserModalFunc} addNewUserCloseModalFunc={addNewUserCloseModalFunc}>
                        <div className='flex flex-col'>
                            <label className='font-inter text-gray-900'>name :</label>
                            <input type="text"
                                value={newProductName}
                                onChange={(event) => {
                                    setNewProductName(event.target.value)
                                }}
                                placeholder='enter product name ...' className='bg-gray-200 font-inter py-2 px-3 rounded-lg' />
                        </div>
                        <div className='flex flex-col'>
                            <label className='font-inter text-gray-900'>description :</label>
                            <textarea type="text"
                                value={newProductDescription}
                                onChange={(event) => {
                                    setNewProductDescription(event.target.value)
                                }}
                                placeholder='enter product name ...' className='bg-gray-200 font-inter py-2 px-3 rounded-lg' />
                        </div>
                        <div className='flex flex-col'>
                            <label className='font-inter text-gray-900'>image address:</label>
                            <input type="text"
                                value={newProductImageAddress}
                                onChange={(event) => {
                                    setNewProductImageAddress(event.target.value)
                                }}
                                placeholder='enter product image address ...' className='bg-gray-200 font-inter py-2 px-3 rounded-lg' />
                        </div>
                        <div className='flex flex-col'>
                            <label className='font-inter text-gray-900'>count :</label>
                            <input type="text"
                                value={newProductCount}
                                onChange={(event) => {
                                    setNewProductCount(event.target.value)
                                }}
                                placeholder='enter product count ...' className='bg-gray-200 font-inter py-2 px-3 rounded-lg' />
                        </div>
                        <div className='flex flex-col'>
                            <label className='font-inter text-gray-900'>price :</label>
                            <input type="text"
                                value={newProductPrice}
                                onChange={(event) => {
                                    setNewProductPrice(event.target.value)
                                }}
                                placeholder='enter product price ...' className='bg-gray-200 font-inter py-2 px-3 rounded-lg' />
                        </div>

                    </AddUserModal>
                )
            }
            {
                showDeleteModal && (
                    <DeleteModal deleteModalMessage="do you want delete this product ?" deleteModalNoBtnHandler={deleteModalNoBtnHandler} deleteModalYesBtnHandler={deleteModalYesBtnHandler} />
                )
            }
            {
                showEditModal && (
                    <EditModal editModalMessage={`do you want edit ${productSelected.name} product info ?`} editModalEditBtnHandler={editModalEditBtnHandler} editModalCloseBtnHandelre={editModalCloseBtnHandelre}>

                        <input className='bg-gray-100 rounded-lg py-2 w-full px-2' type="text" placeholder='enter new product name ...' value={editModalProductName} onChange={(event) => setEditModalProductName(event.target.value)} />
                        <textarea className='bg-gray-100 rounded-lg py-2 w-full px-2' type="text" placeholder='enter new product description ...' value={editModalProductdescription} onChange={(event) => setEditModalProductDescription(event.target.value)}></textarea>
                        <input className='bg-gray-100 rounded-lg py-2 w-full px-2' type="text" placeholder='enter new product count ...' value={editModalProductCount} onChange={(event) => setEditModalProductCount(event.target.value)} />
                        <input className='bg-gray-100 rounded-lg py-2 w-full px-2' type="text" placeholder='enter new product price ...' value={editModalProductPrice} onChange={(event) => setEditModalProductPrice(event.target.value)} />
                        <input className='bg-gray-100 rounded-lg py-2 w-full px-2' type="text" placeholder='enter new product image address ...' value={editModalProductImageAddress} onChange={(event) => setEditModalProductImageAddress(event.target.value)} />
                    </EditModal>
                )
            }

        </div>
    )
}
